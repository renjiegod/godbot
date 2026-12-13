//go:build darwin && cgo && godbot_mac_capture_native

#import "workbench_capture_darwin.h"
#import <Carbon/Carbon.h>
#import <ImageIO/ImageIO.h>
#import <ScreenCaptureKit/ScreenCaptureKit.h>
#import <VideoToolbox/VideoToolbox.h>

extern bool goGBWorkbenchFramePermitted(void);

API_AVAILABLE(macos(14.2))
@interface GBWorkbenchCapture : NSObject <SCStreamOutput, SCStreamDelegate> {
@public
    CGDirectDisplayID displayID;
    CGRect bounds;
    size_t screenWidth, screenHeight;
    double rotation;
@private
    SCStream *_stream;
    CVPixelBufferRef _latest;
    uint64_t _sequence;
    bool _starting, _closing, _failed;
    dispatch_semaphore_t _stopped;
}
- (void)begin;
- (bool)displayMatches;
- (bool)valid;
- (void)close;
- (int)copyFrameAfter:(uint64_t)after limit:(size_t)limit into:(GBWorkbenchFrame *)frame;
@end

@implementation GBWorkbenchCapture
- (void)begin {
    _stopped = dispatch_semaphore_create(0);
    [SCShareableContent getShareableContentExcludingDesktopWindows:NO onScreenWindowsOnly:YES
        completionHandler:^(SCShareableContent *content, NSError *error) {
        @synchronized (self) {
            if (self->_closing) return;
            SCDisplay *display = nil;
            for (SCDisplay *candidate in content.displays) {
                if (candidate.displayID == self->displayID) {
                    display = candidate;
                    break;
                }
            }
            if (error || !display || ![self displayMatches] || !goGBWorkbenchFramePermitted()) {
                self->_failed = true;
                return;
            }
            SCContentFilter *filter = [[SCContentFilter alloc] initWithDisplay:display excludingWindows:@[]];
            SCStreamConfiguration *config = [SCStreamConfiguration new];
            double scale = fmin(1.0, 1280.0 / fmax(self->bounds.size.width, self->bounds.size.height));
            config.width = MAX(2, ((size_t)(self->bounds.size.width * scale)) & ~((size_t)1));
            config.height = MAX(2, ((size_t)(self->bounds.size.height * scale)) & ~((size_t)1));
            config.pixelFormat = kCVPixelFormatType_32BGRA;
            config.showsCursor = YES;
            config.minimumFrameInterval = CMTimeMake(1, 8);
            config.queueDepth = 3;
            self->_stream = [[SCStream alloc] initWithFilter:filter configuration:config delegate:self];
            dispatch_queue_t samples = dispatch_queue_create("godbot.workbench.desktop", DISPATCH_QUEUE_SERIAL);
            if (![self->_stream addStreamOutput:self type:SCStreamOutputTypeScreen sampleHandlerQueue:samples error:NULL]) {
                self->_stream = nil;
                self->_failed = true;
                return;
            }
            self->_starting = true;
            [self->_stream startCaptureWithCompletionHandler:^(NSError *startError) {
                SCStream *stop = nil;
                @synchronized (self) {
                    self->_starting = false;
                    if (startError || self->_closing || self->_failed) {
                        self->_failed |= startError != nil;
                        stop = self->_stream;
                        self->_stream = nil;
                    }
                }
                if (stop) [self stopStream:stop running:!startError];
            }];
        }
    }];
}

- (bool)displayMatches {
    return CGMainDisplayID() == displayID && CGRectEqualToRect(CGDisplayBounds(displayID), bounds) &&
        CGDisplayPixelsWide(displayID) == screenWidth && CGDisplayPixelsHigh(displayID) == screenHeight &&
        CGDisplayRotation(displayID) == rotation;
}

- (bool)valid {
    @synchronized (self) {
        return !_closing && !_failed && [self displayMatches];
    }
}

- (void)stopStream:(SCStream *)stream running:(BOOL)running {
    [stream removeStreamOutput:self type:SCStreamOutputTypeScreen error:NULL];
    if (stream && running) {
        [stream stopCaptureWithCompletionHandler:^(NSError *error) {
            dispatch_semaphore_signal(self->_stopped);
        }];
    } else {
        dispatch_semaphore_signal(_stopped);
    }
}

- (void)close {
    SCStream *stream = nil;
    @synchronized (self) {
        _closing = true;
        if (_latest) {
            CVPixelBufferRelease(_latest);
            _latest = NULL;
        }
        if (!_starting) {
            stream = _stream;
            _stream = nil;
            if (!stream) return;
        }
    }
    if (stream) [self stopStream:stream running:YES];
    dispatch_semaphore_wait(_stopped, dispatch_time(DISPATCH_TIME_NOW, 2 * NSEC_PER_SEC));
}

- (void)stream:(SCStream *)stream didStopWithError:(NSError *)error {
    @synchronized (self) {
        if (stream != _stream) return;
        _failed = true;
        _stream = nil;
    }
    [self stopStream:stream running:NO];
}

- (void)stream:(SCStream *)stream didOutputSampleBuffer:(CMSampleBufferRef)sample ofType:(SCStreamOutputType)type {
    if (type != SCStreamOutputTypeScreen || !CMSampleBufferIsValid(sample) || !CMSampleBufferDataIsReady(sample)) return;
    NSArray *attachments = (__bridge NSArray *)CMSampleBufferGetSampleAttachmentsArray(sample, false);
    NSNumber *status = attachments.firstObject[SCStreamFrameInfoStatus];
    if (!status || status.integerValue != SCFrameStatusComplete) return;
    CVPixelBufferRef pixel = CMSampleBufferGetImageBuffer(sample);
    if (!pixel) return;
    @synchronized (self) {
        if (_closing || _failed || stream != _stream) return;
        if (!goGBWorkbenchFramePermitted() || ![self displayMatches]) {
            _failed = true;
            return;
        }
        if (_latest) CVPixelBufferRelease(_latest);
        _latest = CVPixelBufferRetain(pixel);
        _sequence++;
    }
}

- (int)copyFrameAfter:(uint64_t)after limit:(size_t)limit into:(GBWorkbenchFrame *)frame {
    CVPixelBufferRef pixel;
    @synchronized (self) {
        if (_closing || _failed || ![self displayMatches]) return -1;
        if (!_latest || _sequence <= after) return 0;
        pixel = CVPixelBufferRetain(_latest);
        frame->sequence = _sequence;
    }
    CGImageRef image = NULL;
    OSStatus result = VTCreateCGImageFromCVPixelBuffer(pixel, NULL, &image);
    CVPixelBufferRelease(pixel);
    if (result != noErr || !image) return -1;
    frame->width = (int)CGImageGetWidth(image);
    frame->height = (int)CGImageGetHeight(image);
    for (NSNumber *quality in @[@0.60, @0.40, @0.22]) {
        NSMutableData *data = [NSMutableData data];
        CGImageDestinationRef jpeg = CGImageDestinationCreateWithData((__bridge CFMutableDataRef)data,
            CFSTR("public.jpeg"), 1, NULL);
        if (!jpeg) break;
        NSDictionary *options = @{(__bridge NSString *)kCGImageDestinationLossyCompressionQuality: quality};
        CGImageDestinationAddImage(jpeg, image, (__bridge CFDictionaryRef)options);
        bool ok = CGImageDestinationFinalize(jpeg);
        CFRelease(jpeg);
        if (ok && data.length > 0 && data.length <= limit) {
            frame->data = (__bridge_retained void *)data;
            break;
        }
    }
    CGImageRelease(image);
    return frame->data ? 1 : -1;
}
@end

void *gbWorkbenchCaptureStart(void) {
    if (@available(macOS 14.2, *)) {
        @autoreleasepool {
            GBWorkbenchCapture *capture = [GBWorkbenchCapture new];
            capture->displayID = CGMainDisplayID();
            capture->bounds = CGDisplayBounds(capture->displayID);
            if (!capture->displayID || CGRectIsEmpty(capture->bounds)) return NULL;
            capture->screenWidth = CGDisplayPixelsWide(capture->displayID);
            capture->screenHeight = CGDisplayPixelsHigh(capture->displayID);
            capture->rotation = CGDisplayRotation(capture->displayID);
            [capture begin];
            return (__bridge_retained void *)capture;
        }
    }
    return NULL;
}

void gbWorkbenchCaptureClose(void *capture) {
    if (@available(macOS 14.2, *)) {
        @autoreleasepool {
            GBWorkbenchCapture *source = (__bridge_transfer GBWorkbenchCapture *)capture;
            [source close];
        }
    }
}

int gbWorkbenchCaptureFrame(void *capture, uint64_t after, size_t limit, GBWorkbenchFrame *frame) {
    if (@available(macOS 14.2, *)) {
        @autoreleasepool {
            return [(__bridge GBWorkbenchCapture *)capture copyFrameAfter:after limit:limit into:frame];
        }
    }
    return -1;
}

bool gbWorkbenchCaptureValid(void *capture) {
    if (@available(macOS 14.2, *)) {
        return [(__bridge GBWorkbenchCapture *)capture valid];
    }
    return false;
}

bool gbWorkbenchSupported(void) {
    if (@available(macOS 14.2, *)) return true;
    return false;
}

bool gbWorkbenchSecureInput(void) { return IsSecureEventInputEnabled(); }

CGPoint gbWorkbenchPoint(void *capture, double x, double y) {
    if (@available(macOS 14.2, *)) {
        CGRect rect = ((__bridge GBWorkbenchCapture *)capture)->bounds;
        return CGPointMake(rect.origin.x + x * (rect.size.width - 1),
                           rect.origin.y + y * (rect.size.height - 1));
    }
    return CGPointZero;
}

static void post(CGEventRef event, CGEventFlags flags) {
    if (!event) return;
    CGEventSetFlags(event, flags);
    CGEventPost(kCGHIDEventTap, event);
    CFRelease(event);
}

void gbWorkbenchMouse(CGPoint point, int button, CGEventType type, CGEventFlags flags, int clicks) {
    const CGMouseButton buttons[] = {kCGMouseButtonLeft, kCGMouseButtonCenter, kCGMouseButtonRight};
    CGEventRef event = CGEventCreateMouseEvent(NULL, type, point, buttons[button]);
    if (event && clicks) CGEventSetIntegerValueField(event, kCGMouseEventClickState, clicks);
    post(event, flags);
}

void gbWorkbenchKey(CGKeyCode code, bool down, CGEventFlags flags) {
    post(CGEventCreateKeyboardEvent(NULL, code, down), flags);
}

void gbWorkbenchText(const UniChar *units, size_t length) {
    for (int down = 1; down >= 0; down--) {
        CGEventRef event = CGEventCreateKeyboardEvent(NULL, 0, down);
        if (event) CGEventKeyboardSetUnicodeString(event, length, units);
        post(event, 0);
    }
}

void gbWorkbenchWheel(CGPoint point, int32_t dx, int32_t dy, CGEventFlags flags) {
    CGEventRef event = CGEventCreateScrollWheelEvent(NULL, kCGScrollEventUnitPixel, 2, -dy, -dx);
    if (event) CGEventSetLocation(event, point);
    post(event, flags);
}
