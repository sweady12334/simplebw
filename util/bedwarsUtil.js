// ── Shared Bedwars detection ────────────────────────────────
// Used by all Bedwars features to avoid duplicate code.

let inBedwars = false;

/**
 * Check if the player is currently in a Bedwars game by reading the scoreboard title.
 */
export function checkBedwars() {
    var title = Scoreboard.getTitle();
    if (!title) return false;
    title = ChatLib.removeFormatting(title);
    if (title === "BED WARS") {
        inBedwars = true;
        return true;
    }
    return false;
}

/**
 * Returns whether the player is currently in a Bedwars game.
 */
export function isInBedwars() {
    return inBedwars;
}

/**
 * Reset bedwars state (call on worldLoad).
 */
export function resetBedwars() {
    inBedwars = false;
}

/**
 * Register the standard Bedwars detection chat triggers.
 * Call this once per feature that needs Bedwars detection,
 * or call it once globally and have features read isInBedwars().
 */
export function registerBedwarsDetection() {
    register("chat", function() {
        new Thread(function() {
            Thread.sleep(500);
            checkBedwars();
        }).start();
    }).setCriteria("Protect your bed").setContains();

    register("chat", function() {
        new Thread(function() {
            Thread.sleep(500);
            checkBedwars();
        }).start();
    }).setCriteria("You will respawn because you still have a bed!").setContains();

    register("worldLoad", () => {
        inBedwars = false;
    });
}

/**
 * Check if a container name is a Bedwars shop.
 * @param {string} name
 * @returns {boolean}
 */
export function isBedwarsShop(name) {
    if (name === "Quick Buy") return true;
    if (name.indexOf("Item Shop") !== -1) return true;
    if (name.indexOf("Upgrades") !== -1) return true;
    if (name.indexOf("Traps") !== -1) return true;
    return false;
}

/**
 * Determine the Bedwars mode by checking the scoreboard for team names.
 * @returns {"doubles" | "fours"}
 */
export function getBedwarsMode() {
    if (findInScoreboard("Pink")) {
        return "doubles";
    }
    return "fours";
}

/**
 * Search for a string in the scoreboard lines.
 * @param {string} str
 * @returns {boolean}
 */
export function findInScoreboard(str) {
    let found = false;
    let lines = Scoreboard.getLines();
    for (let i = 0; i < lines.length; i++) {
        if (lines[i]) {
            if ((ChatLib.removeFormatting(lines[i].toString()).search(str) != -1)) {
                found = true;
                return found;
            }
        }
    }
    return found;
}
