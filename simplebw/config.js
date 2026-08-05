import { @Vigilant, @SwitchProperty, @SelectorProperty, @SliderProperty, Color } from 'Vigilance';

@Vigilant("simplebw", "simplebw")
class Settings {

    // ════════════════════════════════════════════════════════════
    // Fun — Shop Challenge
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Shop Challenge",
        description: "Complete a click-the-targets mini-game to unlock the shop in Bedwars!",
        category: "Fun",
        subcategory: "Shop Challenge",
        placeholder: "Activate"
    })
    shopChallenge = true;

    @SliderProperty({
        name: "Timer (seconds)",
        description: "How long you have to clear all targets",
        category: "Fun",
        subcategory: "Shop Challenge",
        min: 3,
        max: 30
    })
    timerSeconds = 7;

    @SliderProperty({
        name: "Min Targets",
        description: "Minimum number of target slots to clear",
        category: "Fun",
        subcategory: "Shop Challenge",
        min: 1,
        max: 20
    })
    targetMin = 4;

    @SliderProperty({
        name: "Max Targets",
        description: "Maximum number of target slots to clear",
        category: "Fun",
        subcategory: "Shop Challenge",
        min: 1,
        max: 20
    })
    targetMax = 5;

    @SliderProperty({
        name: "Penalty (seconds)",
        description: "Time penalty for clicking a wrong slot",
        category: "Fun",
        subcategory: "Shop Challenge",
        min: 0,
        max: 10
    })
    penaltySeconds = 1.0;

    @SliderProperty({
        name: "Cooldown (seconds)",
        description: "How long after completing a challenge before a new one can start (0 = no cooldown)",
        category: "Fun",
        subcategory: "Shop Challenge",
        min: 0,
        max: 30
    })
    cooldownSeconds = 5;

    @SwitchProperty({
        name: "Always Enabled",
        description: "Enable shop challenge in all worlds (not just Bedwars)",
        category: "Fun",
        subcategory: "Shop Challenge",
        placeholder: "Activate"
    })
    alwaysEnabled = true;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Shop Helper (meowtils port)
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Shop Helper",
        description: "Highlights affordable items, replaces clicks with middle clicks, prevents duplicate purchases",
        category: "Bedwars",
        subcategory: "Shop Helper",
        placeholder: "Activate"
    })
    shopHelper = false;

    @SwitchProperty({
        name: "Highlight Affordable",
        description: "Green overlay on items you can afford, red on items you can't",
        category: "Bedwars",
        subcategory: "Shop Helper",
        placeholder: "Activate"
    })
    shopHelperHighlight = true;

    @SwitchProperty({
        name: "Replace Clicks",
        description: "Replaces left clicks with middle clicks for better hitreg on high ping",
        category: "Bedwars",
        subcategory: "Shop Helper",
        placeholder: "Activate"
    })
    shopHelperReplaceClick = true;

    @SwitchProperty({
        name: "Prevent Duplicate",
        description: "Blocks purchasing items you already have an equal or better version of",
        category: "Bedwars",
        subcategory: "Shop Helper",
        placeholder: "Activate"
    })
    shopHelperPreventDupe = true;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Invisible Shop Helper
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Invisible Shop",
        description: "Reveals items after they are purchased during the invisible shop challenge (solos/doubles only)",
        category: "Bedwars",
        subcategory: "Invisible Shop",
        placeholder: "Activate"
    })
    invisibleShop = false;

    // ════════════════════════════════════════════════════════════
    // Fun — Defusal Helper
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Defusal Helper",
        description: "Highlights the correct items to click during the defusal challenge",
        category: "Fun",
        subcategory: "Defusal Helper",
        placeholder: "Activate"
    })
    defusalHelper = false;

    @SwitchProperty({
        name: "Defusal Middle Clicks",
        description: "Replaces left clicks with middle clicks in the GUI (registers better for high ping)",
        category: "Fun",
        subcategory: "Defusal Helper",
        placeholder: "Activate"
    })
    defusalMiddleClick = false;

    @SwitchProperty({
        name: "Defusal Custom GUI",
        description: "Uses a custom GUI for the defusal challenge (use at your own risk)",
        category: "Fun",
        subcategory: "Defusal Helper",
        placeholder: "Activate"
    })
    defusalCustomGui = false;

    @SwitchProperty({
        name: "Block Incorrect Defusal Clicks",
        description: "Blocks incorrect clicks (use at your own risk)",
        category: "Fun",
        subcategory: "Defusal Helper",
        placeholder: "Activate"
    })
    defusalBlockClicks = false;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Emerald Timer
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Emerald Timer",
        description: "Shows the time until next emerald spawn and total emerald spawns in scoreboard",
        category: "Bedwars",
        subcategory: "Emerald Timer",
        placeholder: "Activate"
    })
    emeraldTimer = false;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Diamond Timer
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Diamond Timer",
        description: "Shows the time until next diamond spawn and total diamond spawns in scoreboard",
        category: "Bedwars",
        subcategory: "Diamond Timer",
        placeholder: "Activate"
    })
    diamondTimer = false;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Mining Fatigue Notifier
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Mining Fatigue Reminder",
        description: "Plays a sound when you get and are about to run out of mining fatigue trap",
        category: "Bedwars",
        subcategory: "Mining Fatigue Reminder",
        placeholder: "Activate"
    })
    miningFatigueReminder = false;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Jump Boost Reminder
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Jump Boost Reminder",
        description: "Plays a sound when you're about to run out of jump boost",
        category: "Bedwars",
        subcategory: "Jump Boost Reminder",
        placeholder: "Activate"
    })
    jumpBoostReminder = false;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Out of Arrows Reminder
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Out of Arrows Reminder",
        description: "Plays a sound when you run out of arrows",
        category: "Bedwars",
        subcategory: "Out of Arrows Reminder",
        placeholder: "Activate"
    })
    noArrows = false;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Remove Particles
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Remove Particles",
        description: "Removes certain particles from bedwars (DRASTICALLY improves performance)",
        category: "Bedwars",
        subcategory: "Remove Particles",
        placeholder: "Activate"
    })
    removeParticles = false;

    @SwitchProperty({
        name: "Glyphs",
        description: "Removes the glyphs from emerald and diamond generators",
        category: "Bedwars",
        subcategory: "Remove Particles",
        placeholder: "Activate"
    })
    removeGlyphs = false;

    @SwitchProperty({
        name: "Sponge",
        description: "Removes sponge particles",
        category: "Bedwars",
        subcategory: "Remove Particles",
        placeholder: "Activate"
    })
    removeSponge = false;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Block Item Dropping
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Block Item Dropping",
        description: "Blocks you from dropping certain items",
        category: "Bedwars",
        subcategory: "Block Item Dropping",
        placeholder: "Activate"
    })
    blockDropping = false;

    @SwitchProperty({
        name: "Swords",
        category: "Bedwars",
        subcategory: "Block Item Dropping",
        placeholder: "Activate"
    })
    blockSwords = false;

    @SwitchProperty({
        name: "Bows",
        category: "Bedwars",
        subcategory: "Block Item Dropping",
        placeholder: "Activate"
    })
    blockBows = false;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Show Distance Shot
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Show Distance Shot",
        description: "Shows the distance you shot your opponent from",
        category: "Bedwars",
        subcategory: "Show Distance Shot",
        placeholder: "Activate"
    })
    arrowDistance = false;

    // ════════════════════════════════════════════════════════════
    // Bedwars — Health Indicator
    // ════════════════════════════════════════════════════════════

    @SwitchProperty({
        name: "Health Indicator",
        description: "Displays the health of the player you are fighting above the crosshair",
        category: "Bedwars",
        subcategory: "Health Indicator",
        placeholder: "Activate"
    })
    healthIndicator = false;

    @SelectorProperty({
        name: "Health Indicator Size",
        description: "Change the size of the hearts above the crosshair",
        category: "Bedwars",
        subcategory: "Health Indicator",
        options: ["small", "medium", "large", "much larger"],
    })
    healthIndicatorTextSize = 0;

    @SliderProperty({
        name: "X Offset",
        description: "Move the hearts horizontally (- = left, + = right)",
        category: "Bedwars",
        subcategory: "Health Indicator",
        min: -300,
        max: 300
    })
    healthIndicatorX = 0;

    @SliderProperty({
        name: "Y Offset",
        description: "Move the hearts vertically (- = up, + = down)",
        category: "Bedwars",
        subcategory: "Health Indicator",
        min: -200,
        max: 200
    })
    healthIndicatorY = 0;

    @SliderProperty({
        name: "Duration (seconds)",
        description: "How long the hearts stay visible after you stop attacking",
        category: "Bedwars",
        subcategory: "Health Indicator",
        min: 1,
        max: 30
    })
    healthIndicatorDuration = 3;

    // ════════════════════════════════════════════════════════════
    // Dependencies
    // ════════════════════════════════════════════════════════════

    constructor() {
        this.initialize(this);
        this.addDependency("Health Indicator Size", "Health Indicator");
        this.addDependency("X Offset", "Health Indicator");
        this.addDependency("Y Offset", "Health Indicator");
        this.addDependency("Duration (seconds)", "Health Indicator");
        this.addDependency("Glyphs", "Remove Particles");
        this.addDependency("Sponge", "Remove Particles");
        this.addDependency("Block Incorrect Defusal Clicks", "Defusal Helper");
        this.addDependency("Defusal Middle Clicks", "Defusal Helper");
        this.addDependency("Defusal Custom GUI", "Defusal Helper");
        this.addDependency("Min Targets", "Shop Challenge");
        this.addDependency("Max Targets", "Shop Challenge");
        this.addDependency("Timer (seconds)", "Shop Challenge");
        this.addDependency("Penalty (seconds)", "Shop Challenge");
        this.addDependency("Cooldown (seconds)", "Shop Challenge");
        this.addDependency("Highlight Affordable", "Shop Helper");
        this.addDependency("Replace Clicks", "Shop Helper");
        this.addDependency("Prevent Duplicate", "Shop Helper");
        this.addDependency("Always Enabled", "Shop Challenge");

    }
}

export default new Settings();
