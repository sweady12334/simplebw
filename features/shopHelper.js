import Settings from "../config";

const C0EPacketClickWindow = Java.type("net.minecraft.network.play.client.C0EPacketClickWindow");

const SHOP_NAMES = [
    "Quick Buy", "Blocks", "Melee", "Armor", "Tools",
    "Ranged", "Potions", "Utility", "Rotating Items",
    "Upgrades & Traps", "Traps", "Item Shop", "Upgrades"
];

const TIERS = {
    "minecraft:wooden_sword": 1, "minecraft:stone_sword": 2,
    "minecraft:iron_sword": 3, "minecraft:diamond_sword": 4,
    "minecraft:wooden_pickaxe": 1, "minecraft:stone_pickaxe": 2,
    "minecraft:iron_pickaxe": 3, "minecraft:golden_pickaxe": 4,
    "minecraft:diamond_pickaxe": 5,
    "minecraft:wooden_axe": 1, "minecraft:stone_axe": 2,
    "minecraft:iron_axe": 3, "minecraft:diamond_axe": 4,
    "minecraft:chainmail_boots": 1, "minecraft:iron_boots": 2,
    "minecraft:diamond_boots": 3,
    "minecraft:shears": 1, "minecraft:stick": 1,
};

function inShop(name) {
    for (var i = 0; i < SHOP_NAMES.length; i++) {
        if (name.indexOf(SHOP_NAMES[i]) !== -1) return true;
    }
    return false;
}

function getCategory(reg) {
    if (!reg) return null;
    if (reg.indexOf("sword") !== -1) return "SWORD";
    if (reg.indexOf("pickaxe") !== -1) return "PICKAXE";
    if (reg.indexOf("axe") !== -1) return "AXE";
    if (reg.indexOf("boots") !== -1 || reg.indexOf("leggings") !== -1 ||
        reg.indexOf("chestplate") !== -1 || reg.indexOf("helmet") !== -1) return "ARMOR";
    if (reg === "minecraft:shears") return "SHEARS";
    if (reg === "minecraft:stick") return "STICK";
    return null;
}

function getResources() {
    var r = { Iron: 0, Gold: 0, Diamond: 0, Emerald: 0 };
    var inv = Player.getInventory();
    if (!inv) return r;
    var items = inv.getItems();
    for (var i = 0; i < items.length; i++) {
        var item = items[i];
        if (!item) continue;
        var n = item.getName();
        if (n === "Iron Ingot") r.Iron += item.getStackSize();
        else if (n === "Gold Ingot") r.Gold += item.getStackSize();
        else if (n === "Diamond") r.Diamond += item.getStackSize();
        else if (n === "Emerald") r.Emerald += item.getStackSize();
    }
    return r;
}

function getCost(item) {
    if (!item) return null;
    var lore = item.getLore();
    if (!lore) return null;
    for (var i = 0; i < lore.length; i++) {
        var line = ChatLib.removeFormatting(lore[i]);
        var m = line.match(/Cost:?\s*(\d+)\s*(Iron|Gold|Diamond|Emerald)/i);
        if (m) return { amount: parseInt(m[1]), resource: m[2] };
    }
    return null;
}

function getBestOwned() {
    var best = {};
    var inv = Player.getInventory();
    if (!inv) return best;
    var items = inv.getItems();
    for (var i = 0; i < items.length; i++) {
        var item = items[i];
        if (!item) continue;
        var reg = item.getRegistryName();
        var cat = getCategory(reg);
        if (!cat) continue;
        var tier = TIERS[reg] || 0;
        if (tier > (best[cat] || 0)) best[cat] = tier;
    }
    return best;
}

// ── Highlight affordable items ────────────────────────────
register("renderItemIntoGui", (item, x, y) => {
    if (!Settings.shopHelper) return;
    if (!Settings.shopHelperHighlight) return;
    var container = Player.getContainer();
    if (!container || !inShop(container.getName())) return;
    var cost = getCost(item);
    if (!cost) return;
    var resources = getResources();
    var have = resources[cost.resource] || 0;
    Renderer.translate(0, 0, 0);
    if (have >= cost.amount) {
        Renderer.drawRect(Renderer.color(0, 200, 0, 90), x, y, 16, 16);
    } else {
        Renderer.drawRect(Renderer.color(200, 0, 0, 90), x, y, 16, 16);
    }
});

// ── Handle clicks ─────────────────────────────────────────
register("guiMouseClick", (x, y, button, gui, event) => {
    if (!Settings.shopHelper) return;
    if (button !== 0) return;
    var container = Player.getContainer();
    if (!container || !inShop(container.getName())) return;
    var slot = Client.currentGui.getSlotUnderMouse();
    if (!slot) return;
    var item = slot.getItem();
    var idx = slot.getIndex();
    var wid = container.getWindowId();

    // Prevent downgrade
    if (Settings.shopHelperPreventDupe && item) {
        var reg = item.getRegistryName();
        var cat = getCategory(reg);
        if (cat) {
            var itemTier = TIERS[reg] || 0;
            var owned = getBestOwned();
            var ownedTier = owned[cat] || 0;
            if (itemTier <= ownedTier) {
                cancel(event);
                return;
            }
        }
    }

    // Replace click
    if (Settings.shopHelperReplaceClick) {
        cancel(event);
        Client.sendPacket(new C0EPacketClickWindow(wid, idx, 2, 3, null, 0));
    }
});
