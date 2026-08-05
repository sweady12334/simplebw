import Settings from "../config";
import { isInBedwars, isBedwarsShop } from "../util/bedwarsUtil";

// ── State ──────────────────────────────────────────────────
var active = false, completed = false, failed = false;
var targets = [], clearedSlots = [];
var endTime = 0, penaltyMs = 0, completeTime = 0;
var shopSize = 0, shopRows = 0;
var ox = 0, oy = 0;
var initDone = false;
var cooldownUntil = 0;   // timestamp when cooldown expires

// ── Draw overlay on shop GUI ───────────────────────────────
register(net.minecraftforge.client.event.GuiScreenEvent.DrawScreenEvent.Pre, function(event) {
    try {
    var rawGui = event.gui;
    if (!rawGui) return;
    var cn = rawGui.getClass().getName();
    if (cn.indexOf("GuiContainer") === -1 && cn.indexOf("GuiChest") === -1
        && cn.indexOf("GuiDispenser") === -1 && cn.indexOf("GuiHopper") === -1
        && cn.indexOf("GuiFurnace") === -1 && cn.indexOf("GuiMerchant") === -1) return;

    var container = Player.getContainer();
    if (!container) return;
    var size = container.getSize();
    if (size < 9) return;
    var name = container.getName();

    // ── Init on first frame only ─────────────────────────
    if (!Settings.shopChallenge) return;
    if (!initDone) {
        if (!Settings.alwaysEnabled && !isInBedwars()) return;
        if (!isBedwarsShop(name)) return;
        if (Date.now() < cooldownUntil) return;  // still in cooldown

        shopSize = Math.max(0, size - 36);
        if (shopSize <= 0) shopSize = size;
        shopRows = Math.ceil(shopSize / 9);

        var sw = Renderer.screen.getWidth();
        var sh = Renderer.screen.getHeight();
        var pw = 9 * 18 + 16;
        var ph = shopRows * 18 + 36;
        ox = Math.floor((sw - pw) / 2);
        oy = Math.floor((sh - ph) / 2);

        targets = [];
        var cnt = Settings.targetMin + Math.floor(Math.random() * (Settings.targetMax - Settings.targetMin + 1));
        cnt = Math.min(cnt, shopSize);
        while (targets.length < cnt) {
            var idx = Math.floor(Math.random() * shopSize);
            if (targets.indexOf(idx) === -1) targets.push(idx);
        }
        active = true; completed = false; failed = false;
        clearedSlots = [];
        endTime = Date.now() + Settings.timerSeconds * 1000;
        penaltyMs = 0;
        initDone = true;
    }

    // ── Challenge finished → show original shop ──────────
    if (!active) return;

    // ── Timer / completion check ─────────────────────────
    if (!failed) {
        if (completed) {
            active = false;   // immediately show shop, no re-challenge this session
            return;
        }
        if (Date.now() > endTime + penaltyMs) failed = true;
    }

    // ── Draw overlay ──────────────────────────────────────
    cancel(event);

    var pw = 9 * 18 + 16;
    var ph = shopRows * 18 + 36;

    Tessellator.pushMatrix();
    Renderer.scale(1, 1);

    Renderer.drawRect(Renderer.color(0, 0, 0, 180), ox - 4, oy - 4, pw + 8, ph + 8);

    var title = failed ? "FAILED - Re-open to retry" : "CLEAR ALL TARGETS!";
    Renderer.drawStringWithShadow(title, ox + 8, oy + 5);

    if (!failed) {
        var remain = Math.ceil((endTime + penaltyMs - Date.now()) / 1000);
        if (remain < 0) remain = 0;
        Renderer.drawStringWithShadow("Time: " + remain + "s", ox + pw - 60, oy + 5);
        Renderer.drawStringWithShadow("Cleared: " + clearedSlots.length + " / " + targets.length, ox + 8, oy + ph - 6);
    }

    for (var i = 0; i < shopSize; i++) {
        var col = i % 9;
        var row = Math.floor(i / 9);
        var sx = ox + 8 + col * 18;
        var sy = oy + 18 + row * 18;
        if (clearedSlots.indexOf(i) !== -1) {
            Renderer.drawRect(Renderer.color(0, 200, 50, 220), sx, sy, 16, 16);
        } else if (targets.indexOf(i) !== -1) {
            Renderer.drawRect(Renderer.color(255, 180, 0, 220), sx, sy, 16, 16);
        } else {
            Renderer.drawRect(Renderer.color(40, 40, 40, 240), sx, sy, 16, 16);
        }
    }

    Tessellator.popMatrix();
    } catch(err) {}
});

// ── Click ─────────────────────────────────────────────────
register("guiMouseClick", function(x, y, button, gui, event) {
    if (!active || completed || failed) return;
    cancel(event);

    for (var i = 0; i < shopSize; i++) {
        var col = i % 9;
        var row = Math.floor(i / 9);
        var sx = ox + 8 + col * 18;
        var sy = oy + 18 + row * 18;
        if (x >= sx && x < sx + 16 && y >= sy && y < sy + 16) {
            if (targets.indexOf(i) !== -1 && clearedSlots.indexOf(i) === -1) {
                clearedSlots.push(i);
                if (clearedSlots.length >= targets.length) {
                    completed = true;
                    completeTime = Date.now();
                    cooldownUntil = Date.now() + Settings.cooldownSeconds * 1000;
                }
            } else if (targets.indexOf(i) === -1) {
                penaltyMs += Settings.penaltySeconds * 1000;
            }
            return;
        }
    }
});

// ── Cleanup on close → allows re-challenge on next open ───
register("guiClosed", function() {
    active = false; completed = false; failed = false; initDone = false;
    targets = []; clearedSlots = [];
});
