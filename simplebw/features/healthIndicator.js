import Settings from "../config";

var targetEntity = null;
var tickCount = 0;

// ── Java interop (lazy, won't block module load) ─────────
const C02PacketUseEntity = Java.type("net.minecraft.network.play.client.C02PacketUseEntity");

var _glReady = false;
var _mc, _iconsTex, _tessellator, _wr, _gl, _vfmt, _rl;

function initGL() {
    if (_glReady) return true;
    try {
        _mc  = Java.type("net.minecraft.client.Minecraft").func_71410_x();
        _rl  = Java.type("net.minecraft.util.ResourceLocation");
        _iconsTex = new _rl("textures/gui/icons.png");
        _tessellator = Java.type("net.minecraft.client.renderer.Tessellator").func_178181_a();
        _wr  = _tessellator.func_178180_c();
        _gl  = Java.type("net.minecraft.client.renderer.GlStateManager");
        _vfmt = Java.type("net.minecraft.client.renderer.vertex.DefaultVertexFormats");
        _glReady = true;
        return true;
    } catch (e) { return false; }
}

// Heart UV in icons.png (256×256)
const UV = {
    bg:   [16,  0],  // empty container
    full: [52,  0],  // full red
    half: [61,  0],  // half red
    aF:   [160, 0],  // golden full (self-contained)
    aH:   [169, 0],  // golden half
};
const H = 9;   // heart pixel size
const SP = 8;  // spacing (vanilla: 8px between hearts)
const ROW = 10;

// ── Detect attack ────────────────────────────────────────
register("packetSent", (packet, event) => {
    if (!Settings.healthIndicator) return;
    var action = packet.func_149565_c();
    if (action != "ATTACK") return;
    var f = packet.class.getDeclaredField("field_149567_a");
    f.setAccessible(true);
    targetEntity = World.getWorld().func_73045_a(f.get(packet));
    tickCount = 0;
}).setFilteredClass(C02PacketUseEntity);

// ── Countdown timer ──────────────────────────────────────
register("tick", () => {
    if (!Settings.healthIndicator || !targetEntity) return;
    tickCount++;
    if (tickCount >= Settings.healthIndicatorDuration * 20) {
        targetEntity = null;
        tickCount = 0;
    }
});

// ── Draw vanilla hearts from icons.png ───────────────────
register("renderOverlay", () => {
    if (!Settings.healthIndicator || !targetEntity || tickCount >= Settings.healthIndicatorDuration * 20) return;
    if (!initGL()) return;

    var hp, abs;
    try {
        var el = new EntityLivingBase(targetEntity);
        hp  = el.getHP();
        abs = el.getAbsorption();
    } catch (e) { return; }
    if (hp + abs <= 0) return;

    // ── Size scale from settings ──────────────────────────
    //   small=0 → 0.75x   medium=1 → 1.0x
    //   large=2 → 1.5x    much larger=3 → 2.0x
    var sizeScales = [0.75, 1.0, 1.5, 2.0];
    var scale = sizeScales[Settings.healthIndicatorTextSize] || 1.0;

    var sw = Renderer.screen.getWidth();
    var sh = Renderer.screen.getHeight();
    var baseRowW = ROW * SP;
    var rowW = baseRowW * scale;
    var rx = (sw - rowW) / 2 + Settings.healthIndicatorX;
    var ry = sh / 2 - 28 + Settings.healthIndicatorY;

    _mc.func_110434_K().func_110577_a(_iconsTex); // bind texture
    _gl.func_179094_E();  // push
    _gl.func_179147_l();  // blend on
    _gl.func_179131_c(1, 1, 1, 1); // tint
    _gl.func_179152_a(scale, scale, 1); // scale hearts

    // Scale-adjusted base coordinates
    var sx = rx / scale;
    var sy = ry / scale;

    function heart(x, y, uv) {
        var u = uv[0] / 256.0, v0 = uv[1] / 256.0;
        var ur = (uv[0] + H) / 256.0, vb = (uv[1] + H) / 256.0;
        _wr.func_181668_a(7, _vfmt.field_181707_g); // GL_QUADS, POSITION_TEX
        _wr.func_181662_b(x, y + H, 0).func_181673_a(u, vb).func_181675_d();
        _wr.func_181662_b(x + H, y + H, 0).func_181673_a(ur, vb).func_181675_d();
        _wr.func_181662_b(x + H, y, 0).func_181673_a(ur, v0).func_181675_d();
        _wr.func_181662_b(x, y, 0).func_181673_a(u, v0).func_181675_d();
        _tessellator.func_78381_a(); // draw
    }

    // Health hearts (red) — row 1
    for (var i = 0; i < ROW; i++) {
        var x = sx + i * SP;
        var rem = hp - i * 2;
        heart(x, sy, UV.bg);
        if (rem >= 2)      heart(x, sy, UV.full);
        else if (rem >= 1) heart(x, sy, UV.half);
    }

    // Absorption hearts (golden) — row 2
    if (abs > 0) {
        var ay = sy + H;
        for (var i = 0; i < ROW; i++) {
            var x = sx + i * SP;
            var rem = abs - i * 2;
            if (rem >= 2)      heart(x, ay, UV.aF);
            else if (rem >= 1) heart(x, ay, UV.aH);
            else break;
        }
    }

    _gl.func_179121_F();  // pop
});
