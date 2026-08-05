import Settings from "./config";
import { registerBedwarsDetection } from "./util/bedwarsUtil";

// ── Version announce ─────────────────────────────────────
register("gameLoad", () => {
    ChatLib.chat("&8[&bsimplebw&8] &fv0.1 &aloaded - &f/simplebw");
});

// ── Shared Bedwars detection (global registration) ──────
registerBedwarsDetection();

// ── Bedwars features ─────────────────────────────────────
import "./features/shopChallenge";
import "./features/invisibleShop";
import "./features/defusalHelper";
import "./features/emeraldTimer";
import "./features/diamondTimer";
import "./features/miningFatigue";
import "./features/potionExpire";
import "./features/arrowExpire";
import "./features/blockDropping";
import "./features/shopHelper";
import "./features/arrowDistance";
import "./features/healthIndicator";
import "./features/removeParticles";

// ── Main command ─────────────────────────────────────────
register("command", () => Settings.openGUI())
    .setName("simplebw");
