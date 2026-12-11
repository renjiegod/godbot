//go:build darwin && cgo && godbot_mac_capture_native

#import <AppKit/AppKit.h>
#import <ApplicationServices/ApplicationServices.h>
#import <Carbon/Carbon.h>
#import <CoreGraphics/CoreGraphics.h>
#include <libproc.h>
#include <sys/proc_info.h>
#include <unistd.h>
#include "desktop_bot_action_darwin.h"
#include "_cgo_export.h"

uint64_t gbMacBotWindowProcessStart(int32_t pid) {
    struct proc_bsdinfo process = {0};
    if (pid < 2 || proc_pidinfo(pid, PROC_PIDTBSDINFO, 0, &process, sizeof(process)) != sizeof(process) ||
        process.pbi_pid != (uint32_t)pid || process.pbi_uid != getuid()) {
        return 0;
    }
    return process.pbi_start_tvsec * 1000000ULL + process.pbi_start_tvusec;
}

int gbMacBotWindowAppAllowed(int32_t pid) {
    if (!gbMacSCKBotApplicationAllowed(pid)) return 0;
    NSRunningApplication *app = [NSRunningApplication runningApplicationWithProcessIdentifier:pid];
    NSString *identifier = app.bundleIdentifier.lowercaseString;
    if (!identifier.length || app.activationPolicy != NSApplicationActivationPolicyRegular) return 0;
    static NSSet<NSString *> *protected;
    static dispatch_once_t initialized;
    dispatch_once(&initialized, ^{
        protected = [NSSet setWithArray:@[@"com.apple.terminal", @"com.googlecode.iterm2",
            @"dev.warp.warp-stable", @"dev.warp.warp-preview", @"com.mitchellh.ghostty",
            @"net.kovidgoyal.kitty", @"org.alacritty", @"com.apple.securityagent"]];
    });
    return ![protected containsObject:identifier];
}

static BOOL actionAllowed(uintptr_t token, GBSCKWindowIdentity selected, uint64_t processStart) {
    GBSCKWindowIdentity current;
    return goGBMacBotWindowActionPermitted(token) && !IsSecureEventInputEnabled() &&
        gbMacBotWindowProcessStart(selected.owner) == processStart &&
        gbMacBotWindowAppAllowed(selected.owner) && gbMacSCKReadWindow(selected.window, &current) &&
        gbMacSCKSameWindow(selected, current);
}

static BOOL readAXBounds(CFTypeRef origin, CFTypeRef size, CGRect *bounds) {
    CGPoint point;
    CGSize dimensions;
    if (CFGetTypeID(origin) != AXValueGetTypeID() || CFGetTypeID(size) != AXValueGetTypeID() ||
        !AXValueGetValue(origin, kAXValueCGPointType, &point) || !AXValueGetValue(size, kAXValueCGSizeType, &dimensions) ||
        !isfinite(point.x) || !isfinite(point.y) || !isfinite(dimensions.width) || !isfinite(dimensions.height)) return NO;
    *bounds = (CGRect){point, dimensions};
    return YES;
}

static BOOL matchingBounds(AXUIElementRef window, GBSCKWindowIdentity selected) {
    if (!window || AXUIElementSetMessagingTimeout(window, 0.2f) != kAXErrorSuccess) return NO;
    NSArray *names = @[(__bridge NSString *)kAXPositionAttribute, (__bridge NSString *)kAXSizeAttribute];
    CFArrayRef raw = NULL;
    if (AXUIElementCopyMultipleAttributeValues(window, (__bridge CFArrayRef)names,
            kAXCopyMultipleAttributeOptionStopOnError, &raw) != kAXErrorSuccess) return NO;
    NSArray *values = CFBridgingRelease(raw);
    if (values.count != 2) return NO;
    CGRect bounds;
    return readAXBounds((__bridge CFTypeRef)values[0], (__bridge CFTypeRef)values[1], &bounds) &&
        fabs(bounds.origin.x - selected.x) < 1 && fabs(bounds.origin.y - selected.y) < 1 &&
        fabs(bounds.size.width - selected.width) < 1 && fabs(bounds.size.height - selected.height) < 1;
}

static BOOL uniqueWindowBounds(GBSCKWindowIdentity selected) {
    CFArrayRef raw = CGWindowListCopyWindowInfo(kCGWindowListOptionOnScreenOnly | kCGWindowListExcludeDesktopElements,
        kCGNullWindowID);
    NSArray<NSDictionary *> *windows = CFBridgingRelease(raw);
    BOOL found = NO;
    for (NSDictionary *entry in windows) {
        GBSCKWindowIdentity candidate;
        if (!gbMacSCKWindowSnapshot(entry, &candidate) || candidate.owner != selected.owner ||
            fabs(candidate.x - selected.x) >= 1 || fabs(candidate.y - selected.y) >= 1 ||
            fabs(candidate.width - selected.width) >= 1 || fabs(candidate.height - selected.height) >= 1) continue;
        if (found || candidate.window != selected.window) return NO;
        found = YES;
    }
    return found;
}

static AXUIElementRef copyTargetWindow(AXUIElementRef app, GBSCKWindowIdentity selected, BOOL requireUnique) {
    CFTypeRef raw = NULL;
    if (!requireUnique && AXUIElementCopyAttributeValue(app, kAXFocusedWindowAttribute, &raw) == kAXErrorSuccess && raw) {
        if (CFGetTypeID(raw) == AXUIElementGetTypeID() && matchingBounds((AXUIElementRef)raw, selected)) {
            return (AXUIElementRef)raw;
        }
        CFRelease(raw);
    }
    raw = NULL;
    if (AXUIElementCopyAttributeValue(app, kAXWindowsAttribute, &raw) != kAXErrorSuccess) return NULL;
    id value = CFBridgingRelease(raw);
    if (![value isKindOfClass:NSArray.class]) return NULL;
    NSArray *windows = value;
    if (windows.count > 32) return NULL;
    AXUIElementRef target = NULL;
    for (id candidate in windows) {
        CFTypeRef element = (__bridge CFTypeRef)candidate;
        if (CFGetTypeID(element) != AXUIElementGetTypeID() || !matchingBounds((AXUIElementRef)element, selected)) continue;
        if (target) return NULL;
        target = (AXUIElementRef)element;
    }
    return target ? (AXUIElementRef)CFRetain(target) : NULL;
}

static CGPoint pointInWindow(GBSCKWindowIdentity selected, double x, double y) {
    return CGPointMake(selected.x + x * (selected.width - 1), selected.y + y * (selected.height - 1));
}

static BOOL isBackgroundAction(GBBotWindowAction action) {
    return action.kind == GBBotPressElement || action.kind == GBBotSetElementText;
}

static NSArray *controlProperties(AXUIElementRef element) {
    if (AXUIElementSetMessagingTimeout(element, 0.15f) != kAXErrorSuccess) return nil;
    NSArray *names = @[(__bridge NSString *)kAXRoleAttribute, (__bridge NSString *)kAXSubroleAttribute,
        (__bridge NSString *)kAXPositionAttribute, (__bridge NSString *)kAXSizeAttribute];
    CFArrayRef raw = NULL;
    if (AXUIElementCopyMultipleAttributeValues(element, (__bridge CFArrayRef)names, 0, &raw) != kAXErrorSuccess) return nil;
    NSArray *values = CFBridgingRelease(raw);
    return values.count == 4 && [values[0] isKindOfClass:NSString.class] ? values : nil;
}

static BOOL controlRoleMatches(NSString *role, int kind) {
    if (kind == GBBotPressElement) return [role isEqualToString:(__bridge NSString *)kAXButtonRole];
    return [role isEqualToString:(__bridge NSString *)kAXTextFieldRole] ||
        [role isEqualToString:(__bridge NSString *)kAXTextAreaRole];
}

static BOOL controlSubroleAllowed(id subrole, int kind) {
    if ([subrole isKindOfClass:NSString.class]) {
        return [subrole isEqualToString:(__bridge NSString *)kAXUnknownSubrole] ||
            (kind == GBBotSetElementText && [subrole isEqualToString:(__bridge NSString *)kAXSearchFieldSubrole]);
    }
    CFTypeRef value = (__bridge CFTypeRef)subrole;
    if (value == kCFNull) return YES;
    AXError error;
    return CFGetTypeID(value) == AXValueGetTypeID() && AXValueGetValue(value, kAXValueAXErrorType, &error) &&
        (error == kAXErrorAttributeUnsupported || error == kAXErrorNoValue);
}

typedef struct {
    CGPoint point;
    int kind;
    NSUInteger remaining;
    NSTimeInterval deadline;
    AXUIElementRef match;
} GBAxControlSearch;

// Search only the locally selected window's subtree. App-level hit testing is
// based on z-order, so it can resolve a different window when this one is covered.
// Stop on missing authority, conflicting controls, or an incomplete search.
static BOOL searchWindowControls(AXUIElementRef element, GBAxControlSearch *search, unsigned depth) {
    if (!search->remaining || depth > 14 || NSProcessInfo.processInfo.systemUptime >= search->deadline) return NO;
    search->remaining--;
    if (depth > 0) {
        NSArray *values = controlProperties(element);
        if (!values) return NO;
        CGRect bounds;
        BOOL hasBounds = readAXBounds((__bridge CFTypeRef)values[2], (__bridge CFTypeRef)values[3], &bounds);
        if (hasBounds && !CGRectContainsPoint(bounds, search->point)) return YES;
        NSString *role = values[0];
        if ([values[1] isEqual:(__bridge NSString *)kAXSecureTextFieldSubrole] ||
            [role isEqualToString:(__bridge NSString *)kAXSheetRole] ||
            [role isEqualToString:(__bridge NSString *)kAXDrawerRole] ||
            [role isEqualToString:(__bridge NSString *)kAXWindowRole]) return NO;
        if (controlRoleMatches(role, search->kind)) {
            if (!hasBounds || !controlSubroleAllowed(values[1], search->kind) ||
                (search->match && !CFEqual(search->match, element))) return NO;
            if (!search->match) search->match = (AXUIElementRef)CFRetain(element);
        }
    }

    CFIndex count = 0;
    AXError counted = AXUIElementGetAttributeValueCount(element, kAXChildrenAttribute, &count);
    if (counted == kAXErrorNoValue || counted == kAXErrorAttributeUnsupported ||
        (counted == kAXErrorSuccess && count == 0)) return YES;
    if (counted != kAXErrorSuccess || count < 0 || count > 64 || (NSUInteger)count > search->remaining) return NO;
    CFArrayRef raw = NULL;
    if (AXUIElementCopyAttributeValues(element, kAXChildrenAttribute, 0, count, &raw) != kAXErrorSuccess) return NO;
    NSArray *children = CFBridgingRelease(raw);
    if (children.count != (NSUInteger)count) return NO;
    for (id child in children) {
        CFTypeRef ref = (__bridge CFTypeRef)child;
        if (CFGetTypeID(ref) != AXUIElementGetTypeID() ||
            !searchWindowControls((AXUIElementRef)ref, search, depth + 1)) return NO;
    }
    return YES;
}

static BOOL controlStillBelongs(AXUIElementRef control, AXUIElementRef window, pid_t owner) {
    pid_t elementOwner = 0;
    if (AXUIElementGetPid(control, &elementOwner) != kAXErrorSuccess || elementOwner != owner) return NO;
    NSArray *names = @[(__bridge NSString *)kAXWindowAttribute, (__bridge NSString *)kAXTopLevelUIElementAttribute,
        (__bridge NSString *)kAXEnabledAttribute];
    CFArrayRef raw = NULL;
    if (AXUIElementCopyMultipleAttributeValues(control, (__bridge CFArrayRef)names,
            kAXCopyMultipleAttributeOptionStopOnError, &raw) != kAXErrorSuccess) return NO;
    NSArray *values = CFBridgingRelease(raw);
    return values.count == 3 && CFEqual((__bridge CFTypeRef)values[0], window) &&
        CFEqual((__bridge CFTypeRef)values[1], window) && (__bridge CFTypeRef)values[2] == kCFBooleanTrue;
}

static BOOL controlSupportsOperation(AXUIElementRef control, int kind) {
    if (kind == GBBotPressElement) {
        CFArrayRef raw = NULL;
        if (AXUIElementCopyActionNames(control, &raw) != kAXErrorSuccess) return NO;
        NSArray *actions = CFBridgingRelease(raw);
        return [actions containsObject:(__bridge NSString *)kAXPressAction];
    }
    Boolean settable = false;
    return AXUIElementIsAttributeSettable(control, kAXValueAttribute, &settable) == kAXErrorSuccess && settable;
}

static int performBackgroundAction(uintptr_t token, GBSCKWindowIdentity selected, uint64_t processStart,
                                   AXUIElementRef window, GBBotWindowAction action, NSString *text) {
    GBAxControlSearch search = {.point = pointInWindow(selected, action.x, action.y), .kind = action.kind,
        .remaining = 160, .deadline = NSProcessInfo.processInfo.systemUptime + 2};
    BOOL found = searchWindowControls(window, &search, 0);
    AXUIElementRef control = search.match;
    if (!control) return GBBotInputRefused;

    int result = GBBotInputRefused;
    CGRect current;
    NSArray *values = found ? controlProperties(control) : nil;
    if (values && controlStillBelongs(control, window, selected.owner) &&
        controlRoleMatches(values[0], action.kind) && controlSubroleAllowed(values[1], action.kind) &&
        readAXBounds((__bridge CFTypeRef)values[2], (__bridge CFTypeRef)values[3], &current) &&
        CGRectContainsPoint(current, search.point) && controlSupportsOperation(control, action.kind) &&
        matchingBounds(window, selected) && uniqueWindowBounds(selected) && actionAllowed(token, selected, processStart)) {
        AXError error;
        if (action.kind == GBBotPressElement) {
            error = AXUIElementPerformAction(control, kAXPressAction);
        } else if (text.length > 0 && text.length <= 256) {
            error = AXUIElementSetAttributeValue(control, kAXValueAttribute, (__bridge CFStringRef)text);
        } else {
            CFRelease(control);
            return GBBotInputRefused;
        }
        // A failed or timed-out remote procedure can still have reached the app.
        result = error == kAXErrorSuccess ? GBBotInputPosted : GBBotInputUnconfirmed;
    }
    CFRelease(control);
    return result;
}

static BOOL targetFocused(AXUIElementRef app, GBSCKWindowIdentity selected, BOOL keyboard) {
    if (NSWorkspace.sharedWorkspace.frontmostApplication.processIdentifier != selected.owner ||
        !uniqueWindowBounds(selected)) return NO;
    CFTypeRef focused = NULL;
    if (AXUIElementCopyAttributeValue(app, kAXFocusedWindowAttribute, &focused) != kAXErrorSuccess || !focused) return NO;
    BOOL exact = CFGetTypeID(focused) == AXUIElementGetTypeID() && matchingBounds((AXUIElementRef)focused, selected);
    if (!exact || !keyboard) {
        CFRelease(focused);
        return exact;
    }
    CFTypeRef raw = NULL, window = NULL;
    CFTypeRef subrole = NULL;
    if (AXUIElementCopyAttributeValue(app, kAXFocusedUIElementAttribute, &raw) == kAXErrorSuccess &&
        raw && CFGetTypeID(raw) == AXUIElementGetTypeID()) {
        AXUIElementSetMessagingTimeout((AXUIElementRef)raw, 0.2f);
        AXUIElementCopyAttributeValue((AXUIElementRef)raw, kAXWindowAttribute, &window);
        AXUIElementCopyAttributeValue((AXUIElementRef)raw, kAXSubroleAttribute, &subrole);
    }
    BOOL correctWindow = window && CFEqual(window, focused);
    BOOL secure = subrole && CFEqual(subrole, kAXSecureTextFieldSubrole);
    if (raw) CFRelease(raw);
    if (window) CFRelease(window);
    if (subrole) CFRelease(subrole);
    CFRelease(focused);
    return correctWindow && !secure;
}

static BOOL targetAtPoint(GBSCKWindowIdentity selected, CGPoint point) {
    CGDirectDisplayID display;
    uint32_t count = 0;
    if (CGGetDisplaysWithPoint(point, 1, &display, &count) != kCGErrorSuccess || count == 0) return NO;
    CFArrayRef raw = CGWindowListCopyWindowInfo(kCGWindowListOptionOnScreenOnly | kCGWindowListExcludeDesktopElements,
        kCGNullWindowID);
    NSArray<NSDictionary *> *windows = CFBridgingRelease(raw);
    for (NSDictionary *entry in windows) {
        NSDictionary *rawBounds = entry[(__bridge NSString *)kCGWindowBounds];
        NSNumber *alpha = entry[(__bridge NSString *)kCGWindowAlpha];
        CGRect bounds;
        if (!rawBounds || (alpha && alpha.doubleValue == 0) ||
            !CGRectMakeWithDictionaryRepresentation((__bridge CFDictionaryRef)rawBounds, &bounds) ||
            !CGRectContainsPoint(bounds, point)) continue;
        GBSCKWindowIdentity front;
        return gbMacSCKWindowSnapshot(entry, &front) && gbMacSCKSameWindow(selected, front);
    }
    return NO;
}

static void targetPointerEvent(CGEventRef event, GBSCKWindowIdentity selected) {
    CGEventSetIntegerValueField(event, kCGMouseEventWindowUnderMousePointer, selected.window);
    CGEventSetIntegerValueField(event, kCGMouseEventWindowUnderMousePointerThatCanHandleThisEvent, selected.window);
}

static int postDrag(uintptr_t token, GBSCKWindowIdentity selected, uint64_t processStart, GBBotWindowAction action) {
    enum { steps = 8, eventCount = steps + 2 };
    CGPoint start = pointInWindow(selected, action.x, action.y);
    CGPoint end = pointInWindow(selected, action.toX, action.toY);
    double dx = (end.x - start.x) / steps, dy = (end.y - start.y) / steps;
    GBSCKWindowIdentity window;
    if (hypot(end.x - start.x, end.y - start.y) < 2 || !gbMacSCKReadWindow(selected.window, &window) ||
        !gbMacSCKSameWindow(selected, window)) return GBBotInputRefused;

    CGPoint locations[eventCount];
    CGEventRef events[eventCount] = {NULL};
    BOOL prepared = YES;
    for (size_t i = 0; i < eventCount; i++) {
        CGPoint point = i <= steps ? CGPointMake(start.x + dx*i, start.y + dy*i) : end;
        locations[i] = point;
        if (!targetAtPoint(selected, point)) {
            prepared = NO;
            break;
        }
        CGEventType type = i == 0 ? kCGEventLeftMouseDown :
            i <= steps ? kCGEventLeftMouseDragged : kCGEventLeftMouseUp;
        CGEventRef event = CGEventCreateMouseEvent(NULL, type, point, kCGMouseButtonLeft);
        if (!event) {
            prepared = NO;
            break;
        }
        CGEventSetFlags(event, 0);
        targetPointerEvent(event, selected);
        CGEventSetIntegerValueField(event, kCGMouseEventClickState, 1);
        if (i > 0 && i <= steps) {
            CGEventSetIntegerValueField(event, kCGMouseEventDeltaX, lround(point.x) - lround(locations[i-1].x));
            CGEventSetIntegerValueField(event, kCGMouseEventDeltaY, lround(point.y) - lround(locations[i-1].y));
        }
        events[i] = event;
    }

    size_t sent = 0;
    if (prepared && CGPreflightPostEventAccess()) {
        for (; sent < eventCount; sent++) {
            if (!actionAllowed(token, selected, processStart) ||
                NSWorkspace.sharedWorkspace.frontmostApplication.processIdentifier != selected.owner ||
                !targetAtPoint(selected, locations[sent]) || !goGBMacBotWindowActionPermitted(token)) break;
            CGEventPostToPid(selected.owner, events[sent]);
        }
    }
    if (sent > 0 && sent < eventCount && gbMacBotWindowProcessStart(selected.owner) == processStart) {
        // Release only the original receiving process's button after a stale
        // target or cancellation. No later drag movement is issued.
        CGEventSetLocation(events[eventCount-1], locations[sent-1]);
        CGEventPostToPid(selected.owner, events[eventCount-1]);
    }
    for (size_t i = 0; i < eventCount; i++) {
        if (events[i]) CFRelease(events[i]);
    }
    return sent == eventCount ? GBBotInputPosted : sent > 0 ? GBBotInputUnconfirmed : GBBotInputRefused;
}

static BOOL postAction(uintptr_t token, GBSCKWindowIdentity selected, uint64_t processStart,
                       GBBotWindowAction action, NSString *text, CGPoint point) {
    CGEventRef events[4] = {NULL};
    size_t count = 0;
    BOOL pointer = action.kind <= GBBotScroll;
    if (action.kind == GBBotClick || action.kind == GBBotDoubleClick || action.kind == GBBotRightClick) {
        BOOL right = action.kind == GBBotRightClick;
        int clicks = action.kind == GBBotDoubleClick ? 2 : 1;
        for (int click = 1; click <= clicks; click++) {
            CGMouseButton button = right ? kCGMouseButtonRight : kCGMouseButtonLeft;
            events[count++] = CGEventCreateMouseEvent(NULL, right ? kCGEventRightMouseDown : kCGEventLeftMouseDown, point, button);
            events[count++] = CGEventCreateMouseEvent(NULL, right ? kCGEventRightMouseUp : kCGEventLeftMouseUp, point, button);
            if (events[count-2]) CGEventSetIntegerValueField(events[count-2], kCGMouseEventClickState, click);
            if (events[count-1]) CGEventSetIntegerValueField(events[count-1], kCGMouseEventClickState, click);
        }
    } else if (action.kind == GBBotScroll) {
        events[count++] = CGEventCreateScrollWheelEvent(NULL, kCGScrollEventUnitPixel, 2, -action.deltaY, -action.deltaX);
        if (events[0]) CGEventSetLocation(events[0], point);
    } else if (action.kind == GBBotPressKey || action.kind == GBBotTypeText) {
        UniChar units[256];
        if (action.kind == GBBotTypeText) {
            if (!text.length || text.length > 256) return NO;
            [text getCharacters:units range:NSMakeRange(0, text.length)];
        }
        events[count++] = CGEventCreateKeyboardEvent(NULL, action.key, true);
        events[count++] = CGEventCreateKeyboardEvent(NULL, action.key, false);
        if (action.kind == GBBotTypeText) {
            for (size_t i = 0; i < count; i++) {
                if (events[i]) CGEventKeyboardSetUnicodeString(events[i], text.length, units);
            }
        }
    }

    BOOL valid = count > 0;
    for (size_t i = 0; i < count; i++) {
        if (!events[i]) {
            valid = NO;
            continue;
        }
        CGEventSetFlags(events[i], 0);
        if (pointer) {
            targetPointerEvent(events[i], selected);
        }
    }
    BOOL post = valid && CGPreflightPostEventAccess() && actionAllowed(token, selected, processStart) &&
        NSWorkspace.sharedWorkspace.frontmostApplication.processIdentifier == selected.owner &&
        (!pointer || targetAtPoint(selected, point)) && goGBMacBotWindowActionPermitted(token);
    for (size_t i = 0; i < count; i++) {
        if (post) CGEventPostToPid(selected.owner, events[i]);
        if (events[i]) CFRelease(events[i]);
    }
    return post;
}

static void postWhenFocused(uintptr_t token, GBSCKWindowIdentity selected, uint64_t processStart,
                            GBBotWindowAction action, NSString *text, unsigned attempts) {
    if (!actionAllowed(token, selected, processStart)) {
        goGBMacBotWindowActionFinished(token, 0);
        return;
    }
    BOOL keyboard = action.kind == GBBotPressKey || action.kind == GBBotTypeText;
    AXUIElementRef app = AXUIElementCreateApplication(selected.owner);
    BOOL focused = app && AXUIElementSetMessagingTimeout(app, 0.2f) == kAXErrorSuccess &&
        targetFocused(app, selected, keyboard);
    if (app) CFRelease(app);
    if (!focused && attempts > 0) {
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 80 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{
            postWhenFocused(token, selected, processStart, action, text, attempts - 1);
        });
        return;
    }
    CGPoint point = pointInWindow(selected, action.x, action.y);
    int result = GBBotInputRefused;
    if (focused) {
        if (action.kind == GBBotDrag) {
            result = postDrag(token, selected, processStart, action);
        } else if (postAction(token, selected, processStart, action, text, point)) {
            result = GBBotInputPosted;
        }
    }
    // Let the app consume the input before asking ScreenCaptureKit for its next frame.
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (result == GBBotInputPosted ? 120 : 0) * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{
        goGBMacBotWindowActionFinished(token, result);
    });
}

void gbMacBotWindowPost(uintptr_t token, GBSCKWindowIdentity selected, uint64_t processStart,
                       GBBotWindowAction action, const char *rawText) {
    NSString *text = rawText ? [NSString stringWithUTF8String:rawText] : nil;
    dispatch_async(dispatch_get_main_queue(), ^{
        BOOL background = isBackgroundAction(action);
        if (!actionAllowed(token, selected, processStart) || !uniqueWindowBounds(selected) ||
            (!background && !CGPreflightPostEventAccess())) {
            goGBMacBotWindowActionFinished(token, GBBotInputRefused);
            return;
        }
        AXUIElementRef app = AXUIElementCreateApplication(selected.owner);
        AXUIElementRef window = app && AXUIElementSetMessagingTimeout(app, 0.2f) == kAXErrorSuccess ?
            copyTargetWindow(app, selected, background) : NULL;
        if (app) CFRelease(app);
        if (!window || !actionAllowed(token, selected, processStart)) {
            if (window) CFRelease(window);
            goGBMacBotWindowActionFinished(token, GBBotInputRefused);
            return;
        }
        if (background) {
            int result = performBackgroundAction(token, selected, processStart, window, action, text);
            CFRelease(window);
            dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (result == GBBotInputPosted ? 120 : 0) * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{
                goGBMacBotWindowActionFinished(token, result);
            });
            return;
        }
        if (@available(macOS 14.2, *)) {
            NSRunningApplication *target = [NSRunningApplication runningApplicationWithProcessIdentifier:selected.owner];
            [NSApp yieldActivationToApplication:target];
            [target activateWithOptions:0];
        }
        AXUIElementPerformAction(window, kAXRaiseAction);
        CFRelease(window);
        postWhenFocused(token, selected, processStart, action, text, 8);
    });
}
