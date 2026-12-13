#ifndef GBBOT_MAC_BOT_ACTION_H
#define GBBOT_MAC_BOT_ACTION_H

#include "desktop_sck_stream_darwin.h"

enum {
    GBBotClick = 1,
    GBBotDoubleClick,
    GBBotRightClick,
    GBBotScroll,
    GBBotPressKey,
    GBBotTypeText,
    GBBotPressElement,
    GBBotSetElementText,
    GBBotDrag,
};

enum {
    GBBotInputRefused,
    GBBotInputPosted,
    GBBotInputUnconfirmed,
};

typedef struct {
    int kind;
    double x, y, toX, toY;
    int deltaX, deltaY, key;
} GBBotWindowAction;

uint64_t gbMacBotWindowProcessStart(int32_t pid);
int gbMacBotWindowAppAllowed(int32_t pid);
void gbMacBotWindowPost(uintptr_t token, GBSCKWindowIdentity selected, uint64_t processStart,
                       GBBotWindowAction action, const char *text);

#endif
