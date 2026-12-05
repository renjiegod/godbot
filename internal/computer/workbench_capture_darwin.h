#pragma once

#include <CoreGraphics/CoreGraphics.h>
#include <CoreFoundation/CoreFoundation.h>
#include <stdbool.h>
#include <stdint.h>

typedef struct {
    void *data;
    uint64_t sequence;
    int width;
    int height;
} GBWorkbenchFrame;

void *gbWorkbenchCaptureStart(void);
void gbWorkbenchCaptureClose(void *capture);
int gbWorkbenchCaptureFrame(void *capture, uint64_t after, size_t limit, GBWorkbenchFrame *frame);
bool gbWorkbenchCaptureValid(void *capture);
bool gbWorkbenchSupported(void);
bool gbWorkbenchSecureInput(void);
CGPoint gbWorkbenchPoint(void *capture, double x, double y);
void gbWorkbenchMouse(CGPoint point, int button, CGEventType type, CGEventFlags flags, int clicks);
void gbWorkbenchKey(CGKeyCode code, bool down, CGEventFlags flags);
void gbWorkbenchText(const UniChar *units, size_t length);
void gbWorkbenchWheel(CGPoint point, int32_t dx, int32_t dy, CGEventFlags flags);
