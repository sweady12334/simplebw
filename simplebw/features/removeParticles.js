import Settings from "../config";
import { isInBedwars } from "../util/bedwarsUtil";

let players = [];

register("spawnParticle", (particle, type, event) => {
    if (Settings.removeParticles) {
        if(type.toString() != "REDSTONE" && type.toString() != "CLOUD") {
            return;
        }

        if (isInBedwars() && type.toString() == "REDSTONE" && Settings.removeGlyphs) {
            for (j = 0; j < players.length; j++) {
                if (players[j].distanceTo(particle) < 3) {
                    return;
                }
            }
            cancel(event);
        }

        if (isInBedwars() && type.toString() == "CLOUD" && Settings.removeSponge) {
            cancel(event);
            return;
        }
    }
})

register("step", () => {
    players = World.getAllPlayers();
}).setDelay(2);
