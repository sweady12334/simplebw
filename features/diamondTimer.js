import Settings from "../config";

let inBedwarsGame = false;
let timeSinceGameStart = 0;
let timeUntilDiamond = -1;
let spawnCount = 0;
let stage = 1;

// Diamond stages (SAME across all modes):
//   Tier 1: 30s  (0–18 min)
//   Tier 2: 12s  (18+ min, Diamond III event)

register("step", () => {
    if (Settings.diamondTimer) {
        if (!inBedwarsGame) {
            return;
        }

        if (timeSinceGameStart == 1) {
            stage = 1;
            timeUntilDiamond = 30;
        }

        // Diamond III event at 18 minutes
        else if (timeSinceGameStart == 1080) {
            stage = 2;
            timeUntilDiamond = 0;
        }

        if (timeUntilDiamond == 0) {
            spawnCount++;
            if (stage == 1) {
                timeUntilDiamond = 30;
            }
            else if (stage == 2) {
                timeUntilDiamond = 12;
            }
        }

        updateScoreboard();
        timeUntilDiamond--;
        timeSinceGameStart++;
    }
}).setFps(1);


register("chat", () => {
    new Thread(() => {
        Thread.sleep(1000);
        bedwarsCheck();
    }).start()
    }
  ).setCriteria("Protect your bed").setContains();

  register("chat", () => {
    new Thread(() => {
        Thread.sleep(1000);
        bedwarsCheck();
    }).start()
  }).setCriteria("You will respawn because you still have a bed!").setContains();

register("worldLoad", () => {
    inBedwarsGame = false;
    spawnCount = 0;
    timeSinceGameStart = 0;
});

function updateScoreboard() {
    Scoreboard.setLine(1, `§bDiamonds (§f${spawnCount}§b): §7${timeUntilDiamond.toString()}`, true)
}

function bedwarsCheck () {
    title = Scoreboard.getTitle();
    title = ChatLib.removeFormatting(title)
    if (title == "BED WARS") {
      inBedwarsGame = true;
      timeSinceGameStart = 1;
}}
