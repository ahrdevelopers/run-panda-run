MainGame.Game = function(game) {
    this.game;
    this.add;
    this.camera;
    this.cache;
    this.input;
    this.load;
    this.math;
    this.sound;
    this.stage;
    this.time;
    this.tweens;
    this.world;
    this.particles;
    this.physics;
    this.rnd;
    this.isPlayerAdded = false;
    this.map = null;
    this.layer = null;
    this.fixedScreen = null;
    this.panelScreen = null;
    this.groupScreen = null;
    this.playerVelX = 0;
    this.playerVelY = 0;
    this.effects = null;
    this.player = null;
    this.coins = null;
    this.spines = null;
    this.platforms = null;
    this.jumpTimer = 0;
    this.canDoubleJump = false;
    this.finishLine = null;
    this.countStars = 0;
    this.countCoins = 0;
    this.windowStars = null;
    this.pauseBtn = null
};
MainGame.Game.prototype = {
    create: function() {
        MainGame.isPaused = false;
        MainGame.canCheck = true;
        this.countStars = 0;
        MainGame.gameOver = false;
        this.createLevel();
        this.createButtons();
        playMusic();
        if (MainGame.showFPS) {
            showFps();
            MainGame.textFPS.fixedToCamera = true
        }
        if (MainGame.isGDapiLoaded) gdApi.play()
    },
    createButtons: function() {
        this.panelScreen = game.add.group();
        this.fixedScreen = game.add.group();
        this.panelScreen.fixedToCamera = true;
        var sprite = this.panelScreen.add(game.add.sprite(440, 13, "coin"));
        sprite.scale.setTo(.8,
            .8);
        this.panelScreen.add(game.add.text(80, 10, "Level " + this.game.state.states.levelmenu.levelNum, MainGame.style));
        this.windowStars = this.panelScreen.add(game.add.text(470, 10, "x 0", MainGame.style));
        this.fixedScreen.add(game.add.sprite(0, 0, "fog-background"));
        this.fixedScreen.fixedToCamera = true;
        this.pauseBtn = game.add.button(35, 35, "button-pause", this.goPause, this);
        this.pauseBtn.anchor.setTo(.5, .5);
        this.pauseBtn.fixedToCamera = true;
        this.groupScreen = this.fixedScreen.add(game.add.group());
        this.groupScreen.add(game.add.sprite(120,
            80, "ok_pause"));
        button = this.groupScreen.add(game.add.button(200, 150, "button-replay", this.goToReplay));
        button.inputEnabled = true;
        button = this.groupScreen.add(game.add.button(250, 150, "button-home", this.goToLevelMenu));
        button.inputEnabled = true;
        button = this.groupScreen.add(game.add.button(300, 150, "button-sound1", muteSounds));
        button.inputEnabled = true;
        if (MainGame.isMusicMuted) button.loadTexture("button-sound2");
        button = this.groupScreen.add(game.add.sprite(200, 205, "moregames_text"));
        button.inputEnabled = true;
        button.events.onInputDown.add(clickLogo, this);
        button.visible = false;
        this.fixedScreen.visible = false;
        var logo = this.panelScreen.add(game.add.sprite(10, 310, "logoA10"));
        logo.scale.setTo(.5, .5);
        logo.inputEnabled = true;
        logo.events.onInputDown.add(clickLogo, this);
        logo.visible = false;
    },
    createLevel: function() {
        MainGame.isNextLevel = false;
        game.physics.startSystem(Phaser.Physics.ARCADE);
        var bg = game.add.sprite(0, 0, "game-background");
        bg.fixedToCamera = true;
        this.effects = game.add.group();
        this.effects.enableBody = true;
        this.coins = game.add.group();
        this.coins.enableBody =
            true;
        this.spines = game.add.group();
        this.spines.enableBody = true;
        game.input.onDown.add(this.jumpGo, this);
        var mapName = this.game.state.states.levelmenu.level;
        this.map = game.add.tilemap(mapName);
        this.map.addTilesetImage("tile_background", "tile-set");
        this.layer = this.map.createLayer("back");
        this.platforms = game.add.group();
        this.platforms.enableBody = true;
        var tile;
        var mapLayer;
        var c = this.map.layers.length;
        for (var i = 0; i < c; i++)
            if (this.map.layers[i].name === "spines") mapLayer = this.map.layers[i];
        if (mapLayer != undefined)
            for (var y =
                    0; y < mapLayer.data.length; y++)
                for (var x = 0; x < mapLayer.data[y].length; x++) {
                    tile = mapLayer.data[y][x];
                    if (tile !== null) switch (tile.index) {
                        case 14:
                            this.addSpine(x, y, 1);
                            break;
                        case 15:
                            this.addSpine(x, y, 2);
                            break
                    }
                }
        game.world.setBounds(0, 0, this.map.widthInPixels, 356);
        this.finishLine = this.map.widthInPixels;
        this.map.createFromObjects("coins", 13, "coin", 0, true, false, this.coins);
        this.countCoins = this.game.state.states.game.coins.length;
        this.addPlayer(70, 130);
        if (mapName === null) {
            this.game.state.start("levelmenu");
            return
        } else switch (mapName) {
            case "level_1":
                this.addBox(0,
                    270, 855, 90);
                this.addBox(450, 225, 89, 45);
                this.addBox(765, 180, 89, 90);
                this.addBox(945, 180, 89, 90);
                this.addBox(945, 270, 134, 90);
                this.addBox(1125, 135, 404, 45);
                this.addBox(1165, 270, 585, 90);
                this.addBox(1845, 225, 89, 135);
                this.addBox(1980, 135, 89, 224);
                this.addBox(2250, 135, 134, 45);
                this.addBox(2160, 270, 314, 90);
                break;
            case "level_2":
                this.addBox(0, 270, 404, 90);
                this.addBox(270, 225, 134, 45);
                this.addBox(315, 180, 89, 45);
                this.addBox(495, 135, 89, 45);
                this.addBox(675, 135, 89, 45);
                this.addBox(1080, 135, 134, 45);
                this.addBox(1305, 90, 134,
                    45);
                this.addBox(1575, 90, 179, 45);
                this.addBox(1620, 270, 134, 90);
                this.addBox(1845, 315, 89, 45);
                this.addBox(1935, 225, 89, 135);
                this.addBox(2115, 180, 89, 180);
                this.addBox(2250, 270, 675, 90);
                this.addBox(2430, 180, 44, 90);
                this.addBox(2565, 180, 89, 90);
                this.addBox(855, 270, 629, 90);
                break;
            case "level_3":
                this.addBox(0, 270, 314, 90);
                this.addBox(450, 270, 89, 90);
                this.addBox(630, 270, 89, 90);
                this.addBox(765, 180, 179, 45);
                this.addBox(1035, 270, 269, 90);
                this.addBox(1035, 90, 89, 45);
                this.addBox(1215, 90, 89, 45);
                this.addBox(1395, 225, 179, 45);
                this.addBox(1665, 225, 89, 135);
                this.addBox(1845, 225, 89, 135);
                this.addBox(2025, 225, 134, 135);
                this.addBox(2295, 315, 179, 45);
                this.addBox(2475, 225, 449, 135);
                break;
            case "level_4":
                this.addBox(0, 315, 674, 45);
                this.addBox(810, 315, 179, 45);
                this.addBox(0, 270, 134, 45);
                this.addBox(360, 270, 44, 45);
                this.addBox(1215, 225, 44, 90);
                this.addBox(495, 270, 44, 45);
                this.addBox(900, 270, 179, 45);
                this.addBox(1170, 315, 179, 45);
                this.addBox(1395, 271, 89, 45);
                this.addBox(1890, 270, 134, 90);
                this.addBox(1800, 315, 89, 45);
                this.addBox(1935, 226, 89, 45);
                this.addBox(1575,
                    225, 44, 45);
                this.addBox(1710, 180, 44, 45);
                this.addBox(2115, 181, 44, 45);
                this.addBox(2430, 180, 44, 45);
                this.addBox(2250, 180, 89, 45);
                this.addBox(2565, 180, 89, 45);
                this.addBox(2610, 90, 44, 89);
                this.addBox(2655, 315, 224, 45);
                this.addBox(2970, 315, 179, 45);
                break;
            case "level_5":
                this.addBox(0, 315, 405, 45);
                this.addBox(270, 225, 134, 90);
                this.addBox(495, 180, 44, 180);
                this.addBox(585, 135, 89, 45);
                this.addBox(720, 90, 89, 45);
                this.addBox(900, 315, 450, 45);
                this.addBox(900, 270, 134, 45);
                this.addBox(1395, 315, 89, 45);
                this.addBox(1170, 225, 44, 90);
                this.addBox(1485, 270, 89, 90);
                this.addBox(1620, 225, 179, 135);
                this.addBox(1755, 180, 89, 45);
                this.addBox(2070, 180, 89, 45);
                this.addBox(1935, 180, 44, 45);
                this.addBox(2250, 135, 44, 45);
                this.addBox(2385, 135, 89, 45);
                this.addBox(2700, 315, 44, 45);
                this.addBox(2835, 315, 134, 45);
                this.addBox(3015, 270, 134, 90);
                this.addBox(1305, 225, 44, 90);
                break;
            case "level_6":
                this.addBox(765, 225, 224, 45);
                this.addBox(0, 225, 269, 135);
                this.addBox(405, 270, 89, 90);
                this.addBox(1125, 225, 44, 45);
                this.addBox(585, 270, 89, 90);
                this.addBox(1260, 225, 44, 45);
                this.addBox(1395,
                    225, 44, 45);
                this.addBox(1530, 225, 44, 45);
                this.addBox(1665, 180, 44, 45);
                this.addBox(1800, 270, 134, 90);
                this.addBox(1980, 315, 269, 45);
                this.addBox(2070, 270, 180, 45);
                this.addBox(2115, 225, 135, 45);
                this.addBox(2160, 180, 89, 45);
                this.addBox(2385, 180, 89, 45);
                this.addBox(2385, 225, 135, 45);
                this.addBox(2385, 270, 180, 45);
                this.addBox(2385, 315, 359, 45);
                this.addBox(2880, 315, 270, 45);
                this.addBox(2925, 270, 225, 45);
                this.addBox(2970, 180, 44, 90);
                break;
            case "level_7":
                this.addBox(0, 270, 314, 90);
                this.addBox(405, 270, 134, 90);
                this.addBox(945,
                    270, 134, 90);
                this.addBox(1170, 315, 854, 45);
                this.addBox(540, 180, 134, 45);
                this.addBox(810, 180, 134, 45);
                this.addBox(495, 225, 89, 45);
                this.addBox(900, 225, 89, 45);
                this.addBox(1215, 270, 809, 45);
                this.addBox(1260, 225, 450, 45);
                this.addBox(1305, 180, 315, 45);
                this.addBox(1350, 135, 180, 45);
                this.addBox(1395, 90, 44, 45);
                this.addBox(2115, 315, 225, 45);
                this.addBox(2475, 270, 180, 90);
                this.addBox(2745, 270, 270, 90);
                this.addBox(2160, 270, 180, 45);
                this.addBox(2250, 180, 225, 90);
                this.addBox(2475, 225, 90, 45);
                this.addBox(3150, 270, 270, 90);
                this.addBox(3510,
                    270, 135, 45);
                this.addBox(3780, 270, 135, 45);
                this.addBox(3510, 315, 90, 45);
                this.addBox(4005, 270, 90, 45);
                this.addBox(4320, 270, 90, 45);
                this.addBox(4500, 270, 225, 45);
                this.addBox(4185, 270, 45, 45);
                break;
            case "level_8":
                this.addBox(0, 270, 404, 45);
                this.addBox(180, 180, 44, 45);
                this.addBox(180, 225, 224, 45);
                this.addBox(540, 225, 179, 45);
                this.addBox(630, 270, 179, 45);
                this.addBox(630, 315, 224, 45);
                this.addBox(945, 315, 629, 45);
                this.addBox(945, 270, 134, 45);
                this.addBox(1305, 270, 89, 45);
                this.addBox(1665, 270, 89, 90);
                this.addBox(1800, 225,
                    89, 135);
                this.addBox(1935, 180, 89, 180);
                this.addBox(2070, 135, 89, 225);
                this.addBox(2205, 90, 89, 270);
                this.addBox(2295, 315, 314, 45);
                this.addBox(2430, 135, 44, 45);
                this.addBox(2565, 135, 44, 45);
                this.addBox(2700, 135, 44, 45);
                this.addBox(2835, 135, 44, 45);
                this.addBox(2970, 135, 44, 45);
                this.addBox(2700, 315, 44, 45);
                this.addBox(2835, 315, 44, 45);
                this.addBox(2970, 315, 44, 45);
                this.addBox(3060, 315, 89, 45);
                this.addBox(3240, 315, 134, 45);
                this.addBox(3825, 270, 44, 45);
                this.addBox(3420, 270, 269, 90);
                this.addBox(3870, 225, 179, 45);
                this.addBox(4185,
                    225, 134, 45);
                this.addBox(4320, 315, 404, 45);
                this.addBox(4230, 270, 89, 90);
                break;
            case "level_9":
                this.addBox(450, 135, 360, 45);
                this.addBox(945, 135, 179, 45);
                this.addBox(0, 225, 269, 135);
                this.addBox(270, 225, 44, 45);
                this.addBox(1305, 270, 89, 90);
                this.addBox(405, 270, 314, 90);
                this.addBox(765, 315, 134, 45);
                this.addBox(1350, 135, 134, 45);
                this.addBox(405, 0, 44, 180);
                this.addBox(945, 270, 269, 90);
                this.addBox(1440, 315, 134, 45);
                this.addBox(1620, 315, 134, 45);
                this.addBox(1800, 315, 224, 45);
                this.addBox(1845, 270, 179, 45);
                this.addBox(1890, 225,
                    134, 45);
                this.addBox(1935, 180, 539, 45);
                this.addBox(1980, 0, 494, 90);
                this.addBox(2655, 180, 44, 90);
                this.addBox(2565, 270, 134, 90);
                this.addBox(2745, 315, 269, 45);
                this.addBox(2835, 270, 179, 45);
                this.addBox(2925, 225, 179, 45);
                this.addBox(3015, 180, 134, 45);
                this.addBox(3240, 180, 449, 45);
                this.addBox(3285, 135, 269, 45);
                this.addBox(3510, 225, 224, 135);
                this.addBox(3825, 315, 449, 45);
                this.addBox(3825, 225, 44, 90);
                this.addBox(4230, 225, 134, 90);
                this.addBox(4005, 270, 44, 45);
                this.addBox(4455, 0, 269, 90);
                this.addBox(4500, 90, 224, 45);
                this.addBox(4455,
                    225, 269, 90);
                break;
            case "level_10":
                this.addBox(855, 90, 495, 45);
                this.addBox(630, 270, 224, 45);
                this.addBox(45, 225, 179, 45);
                this.addBox(360, 225, 89, 45);
                this.addBox(1395, 270, 89, 90);
                this.addBox(315, 270, 134, 45);
                this.addBox(720, 180, 44, 90);
                this.addBox(1575, 270, 89, 45);
                this.addBox(270, 315, 224, 45);
                this.addBox(585, 315, 764, 45);
                this.addBox(1755, 270, 134, 45);
                this.addBox(1935, 270, 134, 45);
                this.addBox(2160, 270, 179, 45);
                this.addBox(1575, 315, 764, 45);
                this.addBox(2430, 0, 134, 45);
                this.addBox(2430, 180, 134, 45);
                this.addBox(2655, 135,
                    224, 45);
                this.addBox(2745, 90, 44, 45);
                this.addBox(2880, 270, 269, 90);
                this.addBox(3150, 135, 44, 224);
                this.addBox(3195, 135, 134, 45);
                this.addBox(3105, 225, 44, 45);
                this.addBox(3330, 135, 44, 134);
                this.addBox(3330, 270, 224, 90);
                this.addBox(3510, 225, 134, 45);
                this.addBox(3780, 225, 89, 45);
                this.addBox(4185, 225, 134, 45);
                this.addBox(3960, 225, 89, 45);
                this.addBox(3555, 315, 765, 45);
                this.addBox(4455, 225, 224, 45);
                this.addBox(4410, 180, 44, 90);
                this.addBox(4680, 180, 44, 90);
                break;
            case "level_11":
                this.addBox(0, 270, 224, 90);
                this.addBox(225, 315,
                    179, 45);
                this.addBox(225, 45, 629, 45);
                this.addBox(270, 90, 179, 45);
                this.addBox(315, 135, 89, 45);
                this.addBox(495, 315, 764, 45);
                this.addBox(540, 270, 314, 45);
                this.addBox(585, 225, 269, 45);
                this.addBox(1125, 45, 44, 45);
                this.addBox(1170, 45, 269, 90);
                this.addBox(1080, 0, 44, 45);
                this.addBox(1215, 135, 44, 45);
                this.addBox(1575, 90, 44, 45);
                this.addBox(1755, 90, 44, 45);
                this.addBox(1395, 315, 44, 45);
                this.addBox(1575, 315, 44, 45);
                this.addBox(1755, 315, 44, 45);
                this.addBox(1935, 315, 44, 45);
                this.addBox(2025, 315, 89, 45);
                this.addBox(1935, 90, 44, 45);
                this.addBox(1980, 90, 539, 90);
                this.addBox(2205, 315, 359, 45);
                this.addBox(2700, 180, 224, 45);
                this.addBox(2655, 225, 269, 45);
                this.addBox(2565, 270, 359, 90);
                this.addBox(2700, 0, 224, 90);
                this.addBox(3060, 45, 1034, 45);
                this.addBox(3015, 315, 179, 45);
                this.addBox(3285, 270, 134, 45);
                this.addBox(3555, 270, 89, 45);
                this.addBox(3780, 270, 89, 45);
                this.addBox(4005, 315, 44, 45);
                this.addBox(4185, 315, 539, 45);
                this.addBox(4275, 135, 359, 90);
                this.addBox(4230, 180, 44, 45);
                break;
            case "level_12":
                this.addBox(0, 225, 404, 135);
                this.addBox(0, 45, 314, 45);
                this.addBox(405, 270, 44, 90);
                this.addBox(585, 270, 44, 90);
                this.addBox(540, 225, 134, 45);
                this.addBox(810, 270, 314, 45);
                this.addBox(765, 315, 359, 45);
                this.addBox(855, 225, 224, 45);
                this.addBox(1215, 270, 134, 45);
                this.addBox(1305, 180, 584, 45);
                this.addBox(1260, 225, 134, 45);
                this.addBox(1305, 0, 629, 45);
                this.addBox(1755, 135, 44, 45);
                this.addBox(1485, 135, 44, 45);
                this.addBox(1800, 225, 314, 45);
                this.addBox(2025, 180, 449, 45);
                this.addBox(2160, 0, 359, 45);
                this.addBox(2160, 135, 179, 45);
                this.addBox(2430, 135, 269, 45);
                this.addBox(2610, 90, 89,
                    45);
                this.addBox(2745, 270, 539, 90);
                this.addBox(3060, 225, 89, 45);
                this.addBox(3105, 180, 44, 45);
                this.addBox(3150, 135, 224, 135);
                this.addBox(3285, 90, 44, 45);
                this.addBox(3375, 315, 44, 45);
                this.addBox(3420, 270, 1305, 90);
                this.addBox(3555, 225, 179, 45);
                this.addBox(3645, 180, 44, 45);
                this.addBox(3690, 90, 44, 135);
                break;
            case "level_13":
                this.addBox(0, 315, 1124, 45);
                this.addBox(945, 0, 44, 225);
                this.addBox(765, 90, 89, 90);
                this.addBox(675, 180, 179, 45);
                this.addBox(540, 225, 269, 45);
                this.addBox(495, 270, 314, 45);
                this.addBox(0, 225, 224, 45);
                this.addBox(0,
                    270, 314, 45);
                this.addBox(1170, 270, 44, 45);
                this.addBox(1260, 225, 44, 45);
                this.addBox(1350, 180, 44, 45);
                this.addBox(1395, 135, 89, 45);
                this.addBox(1575, 135, 134, 90);
                this.addBox(1800, 90, 44, 45);
                this.addBox(1800, 135, 224, 45);
                this.addBox(1935, 90, 89, 45);
                this.addBox(2070, 0, 44, 180);
                this.addBox(1980, 270, 224, 45);
                this.addBox(2385, 0, 44, 180);
                this.addBox(2295, 270, 224, 45);
                this.addBox(2610, 270, 44, 45);
                this.addBox(2790, 315, 89, 45);
                this.addBox(2925, 270, 495, 45);
                this.addBox(2925, 90, 134, 45);
                this.addBox(3195, 225, 224, 45);
                this.addBox(3240,
                    180, 179, 45);
                this.addBox(3285, 90, 134, 90);
                this.addBox(3510, 180, 134, 45);
                this.addBox(3690, 270, 224, 90);
                this.addBox(3960, 270, 270, 90);
                this.addBox(4275, 270, 134, 45);
                this.addBox(4365, 180, 44, 90);
                this.addBox(4455, 225, 44, 90);
                this.addBox(4545, 270, 44, 45);
                this.addBox(4275, 315, 449, 45);
                break;
            case "level_14":
                this.addBox(0, 315, 494, 45);
                this.addBox(135, 270, 359, 45);
                this.addBox(315, 180, 44, 45);
                this.addBox(585, 225, 134, 45);
                this.addBox(765, 270, 44, 90);
                this.addBox(855, 225, 134, 45);
                this.addBox(630, 45, 89, 45);
                this.addBox(855, 45, 89,
                    45);
                this.addBox(1035, 180, 134, 135);
                this.addBox(1125, 90, 44, 90);
                this.addBox(1170, 135, 224, 45);
                this.addBox(1170, 180, 269, 45);
                this.addBox(1485, 225, 44, 45);
                this.addBox(1620, 225, 44, 45);
                this.addBox(1485, 270, 494, 45);
                this.addBox(1845, 225, 44, 45);
                this.addBox(1890, 180, 89, 90);
                this.addBox(1935, 135, 359, 45);
                this.addBox(2655, 225, 89, 45);
                this.addBox(2835, 180, 180, 45);
                this.addBox(2250, 180, 89, 45);
                this.addBox(2250, 225, 134, 45);
                this.addBox(2250, 270, 179, 45);
                this.addBox(2250, 315, 629, 45);
                this.addBox(2610, 270, 269, 45);
                this.addBox(2970,
                    225, 359, 45);
                this.addBox(3240, 180, 89, 45);
                this.addBox(3240, 135, 134, 45);
                this.addBox(3420, 90, 134, 45);
                this.addBox(3600, 0, 44, 135);
                this.addBox(3555, 225, 44, 45);
                this.addBox(3555, 270, 989, 90);
                this.addBox(3825, 225, 44, 45);
                this.addBox(3960, 225, 44, 45);
                this.addBox(4095, 225, 89, 45);
                this.addBox(4275, 225, 89, 45);
                this.addBox(4455, 225, 89, 45);
                this.addBox(4185, 0, 89, 45);
                this.addBox(4365, 0, 89, 45);
                this.addBox(4545, 0, 179, 135);
                this.addBox(4545, 315, 179, 45);
                break;
            case "level_15":
                this.addBox(0, 270, 179, 90);
                this.addBox(315, 315, 89,
                    45);
                this.addBox(495, 315, 89, 45);
                this.addBox(675, 225, 134, 45);
                this.addBox(900, 180, 134, 45);
                this.addBox(1080, 270, 629, 90);
                this.addBox(1485, 135, 89, 45);
                this.addBox(1710, 180, 44, 45);
                this.addBox(1890, 180, 44, 45);
                this.addBox(1845, 315, 179, 45);
                this.addBox(2115, 270, 269, 90);
                this.addBox(2160, 225, 224, 45);
                this.addBox(2205, 180, 179, 45);
                this.addBox(2340, 135, 44, 45);
                this.addBox(2475, 270, 89, 90);
                this.addBox(2655, 270, 269, 90);
                this.addBox(3105, 270, 89, 90);
                this.addBox(3375, 270, 44, 90);
                this.addBox(3510, 225, 44, 90);
                this.addBox(3555,
                    270, 359, 45);
                this.addBox(3555, 315, 539, 45);
                this.addBox(3600, 135, 134, 45);
                this.addBox(3825, 135, 44, 45);
                this.addBox(3960, 135, 44, 45);
                this.addBox(4140, 225, 44, 45);
                this.addBox(4275, 270, 449, 45);
                this.addBox(4230, 315, 494, 45);
                this.addBox(4275, 45, 134, 90);
                this.addBox(4590, 45, 134, 90);
                this.addBox(4140, 0, 179, 45);
                this.addBox(1170, 90, 224, 45);
                break;
            case "level_16":
                this.addBox(0, 225, 314, 45);
                this.addBox(0, 270, 449, 45);
                this.addBox(0, 315, 539, 45);
                this.addBox(315, 45, 179, 45);
                this.addBox(450, 90, 179, 45);
                this.addBox(585, 135, 89, 45);
                this.addBox(585, 315, 134, 45);
                this.addBox(810, 270, 449, 45);
                this.addBox(810, 315, 720, 45);
                this.addBox(1395, 270, 134, 45);
                this.addBox(1665, 270, 719, 45);
                this.addBox(1845, 135, 44, 45);
                this.addBox(1800, 180, 224, 45);
                this.addBox(1755, 225, 449, 45);
                this.addBox(1665, 315, 899, 45);
                this.addBox(2700, 315, 0, 45);
                this.addBox(2880, 270, 585, 45);
                this.addBox(3060, 225, 449, 45);
                this.addBox(3240, 180, 314, 45);
                this.addBox(3420, 135, 179, 45);
                this.addBox(3780, 135, 89, 45);
                this.addBox(4005, 180, 44, 45);
                this.addBox(4185, 135, 89, 45);
                this.addBox(4410,
                    180, 44, 45);
                this.addBox(4500, 225, 44, 45);
                this.addBox(4590, 270, 44, 45);
                this.addBox(4590, 315, 134, 45);
                this.addBox(2700, 315, 764, 45);
                break;
            case "level_17":
                this.addBox(0, 315, 1664, 45);
                this.addBox(360, 45, 89, 45);
                this.addBox(540, 270, 134, 45);
                this.addBox(720, 180, 44, 45);
                this.addBox(810, 225, 134, 90);
                this.addBox(945, 135, 89, 45);
                this.addBox(1080, 180, 134, 135);
                this.addBox(1215, 90, 89, 45);
                this.addBox(1350, 135, 134, 180);
                this.addBox(1665, 270, 404, 90);
                this.addBox(1620, 0, 224, 45);
                this.addBox(1800, 225, 269, 45);
                this.addBox(1935, 180,
                    44, 45);
                this.addBox(2025, 180, 44, 45);
                this.addBox(2205, 135, 44, 45);
                this.addBox(2160, 315, 224, 45);
                this.addBox(2475, 315, 44, 45);
                this.addBox(2475, 135, 44, 45);
                this.addBox(2610, 90, 89, 90);
                this.addBox(2700, 135, 44, 45);
                this.addBox(2700, 180, 89, 45);
                this.addBox(2610, 315, 494, 45);
                this.addBox(2925, 180, 89, 45);
                this.addBox(2970, 135, 134, 45);
                this.addBox(3015, 90, 89, 45);
                this.addBox(3285, 90, 44, 45);
                this.addBox(3285, 315, 44, 45);
                this.addBox(3375, 315, 809, 45);
                this.addBox(3465, 180, 89, 45);
                this.addBox(3690, 135, 179, 45);
                this.addBox(3735,
                    90, 89, 45);
                this.addBox(3825, 180, 134, 45);
                this.addBox(4320, 315, 224, 45);
                this.addBox(4635, 315, 89, 45);
                break;
            case "level_18":
                this.addBox(0, 270, 404, 90);
                this.addBox(270, 180, 44, 90);
                this.addBox(360, 180, 44, 90);
                this.addBox(495, 225, 89, 45);
                this.addBox(495, 270, 44, 90);
                this.addBox(675, 225, 44, 135);
                this.addBox(810, 315, 44, 45);
                this.addBox(945, 225, 134, 135);
                this.addBox(990, 180, 89, 45);
                this.addBox(1125, 270, 134, 90);
                this.addBox(1260, 45, 89, 45);
                this.addBox(1350, 270, 44, 90);
                this.addBox(1530, 315, 1034, 45);
                this.addBox(1575, 270, 44,
                    45);
                this.addBox(1665, 270, 44, 45);
                this.addBox(1620, 90, 179, 45);
                this.addBox(2385, 225, 44, 90);
                this.addBox(2475, 225, 44, 90);
                this.addBox(2565, 225, 134, 135);
                this.addBox(2610, 180, 89, 45);
                this.addBox(2250, 135, 44, 45);
                this.addBox(2250, 90, 89, 45);
                this.addBox(2250, 45, 134, 45);
                this.addBox(2835, 225, 44, 45);
                this.addBox(2835, 270, 314, 90);
                this.addBox(3240, 270, 134, 90);
                this.addBox(3465, 180, 89, 45);
                this.addBox(3645, 180, 89, 45);
                this.addBox(3960, 225, 134, 45);
                this.addBox(4185, 225, 44, 45);
                this.addBox(4320, 225, 89, 45);
                this.addBox(4455,
                    180, 89, 45);
                this.addBox(4590, 315, 359, 45);
                this.addBox(4680, 135, 44, 45);
                this.addBox(4815, 135, 44, 45);
                this.addBox(5040, 225, 44, 45);
                this.addBox(5130, 315, 179, 45);
                this.addBox(5310, 225, 224, 45);
                this.addBox(5580, 180, 179, 45);
                this.addBox(5895, 180, 44, 45);
                this.addBox(6075, 135, 44, 45);
                this.addBox(6030, 270, 44, 45);
                this.addBox(5805, 315, 494, 45);
                break;
            case "level_19":
                this.addBox(0, 270, 224, 45);
                this.addBox(0, 315, 1214, 45);
                this.addBox(360, 180, 44, 45);
                this.addBox(495, 135, 224, 45);
                this.addBox(900, 225, 89, 90);
                this.addBox(945, 180,
                    44, 45);
                this.addBox(855, 270, 44, 45);
                this.addBox(1125, 225, 89, 90);
                this.addBox(1080, 270, 44, 45);
                this.addBox(1440, 315, 134, 45);
                this.addBox(1575, 225, 134, 135);
                this.addBox(1800, 225, 89, 45);
                this.addBox(1980, 225, 89, 45);
                this.addBox(2160, 225, 44, 45);
                this.addBox(2295, 225, 44, 45);
                this.addBox(2475, 135, 224, 45);
                this.addBox(2385, 315, 404, 45);
                this.addBox(2880, 270, 224, 45);
                this.addBox(2970, 225, 179, 45);
                this.addBox(3060, 180, 89, 45);
                this.addBox(3330, 180, 89, 45);
                this.addBox(3645, 225, 44, 45);
                this.addBox(3735, 225, 44, 45);
                this.addBox(3825,
                    225, 44, 45);
                this.addBox(3510, 270, 494, 90);
                this.addBox(3555, 45, 404, 45);
                this.addBox(4095, 270, 89, 90);
                this.addBox(4275, 180, 89, 180);
                this.addBox(4455, 270, 89, 90);
                this.addBox(4635, 180, 89, 180);
                this.addBox(4905, 225, 44, 45);
                this.addBox(5130, 270, 44, 45);
                this.addBox(5310, 270, 269, 90);
                this.addBox(5580, 315, 719, 45);
                this.addBox(5760, 270, 539, 45);
                this.addBox(6030, 180, 44, 90);
                break;
            case "level_20":
                this.addBox(0, 270, 1079, 90);
                this.addBox(360, 135, 89, 45);
                this.addBox(675, 135, 89, 45);
                this.addBox(900, 135, 44, 45);
                this.addBox(1035, 225,
                    44, 45);
                this.addBox(1170, 135, 314, 45);
                this.addBox(1125, 315, 764, 45);
                this.addBox(1530, 135, 44, 45);
                this.addBox(1620, 135, 44, 45);
                this.addBox(1845, 225, 44, 90);
                this.addBox(1980, 270, 89, 90);
                this.addBox(2250, 225, 89, 135);
                this.addBox(2385, 315, 89, 45);
                this.addBox(2520, 90, 179, 45);
                this.addBox(2565, 315, 89, 45);
                this.addBox(2745, 315, 494, 45);
                this.addBox(2880, 270, 269, 45);
                this.addBox(3240, 180, 44, 45);
                this.addBox(3420, 135, 89, 45);
                this.addBox(3600, 315, 89, 45);
                this.addBox(3780, 225, 89, 45);
                this.addBox(3960, 180, 449, 180);
                this.addBox(4545,
                    135, 89, 45);
                this.addBox(4410, 225, 44, 45);
                this.addBox(4410, 270, 89, 90);
                this.addBox(4500, 315, 1799, 45);
                this.addBox(4905, 225, 89, 90);
                this.addBox(5220, 180, 89, 135);
                this.addBox(5490, 225, 44, 45);
                this.addBox(5445, 270, 134, 45);
                break
        }
    },
    addPlayer: function(vX, vY) {
        this.player = game.add.sprite(vX, vY, "panda");
        game.physics.enable(this.player, Phaser.Physics.ARCADE);
        this.player.anchor.setTo(.5, 0);
        this.player.animations.add("panda_run");
        this.player.animations.play("panda_run", 30, true);
        this.player.body.gravity.y = 800;
        this.player.body.collideWorldBounds =
            false;
        this.player.body.setSize(30, 70, 5, 10);
        game.camera.follow(this.player);
        this.isPlayerAdded = true
    },
    addSpine: function(vX, vY, vType) {
        var t_kletka = this.spines.add(game.add.sprite(vX * 45 + 45 / 2, vY * 45 + 45 / 2, "spines" + vType));
        t_kletka.anchor.setTo(.5, .5);
        if (vType === 1) t_kletka.body.setSize(20, 10, 0, 20);
        else t_kletka.body.setSize(20, 10, 0, -20)
    },
    addBox: function(vX, vY, vW, vH) {
        var box = this.platforms.create(vX, vY, "ground");
        box.body.immovable = true;
        box.height = vH;
        box.width = vW
    },
    addStar: function(vX, vY) {
        var box = this.coins.create(vX,
            vY, "coin");
        box.body.immovable = true;
        box.anchor.setTo(.5, .5);
        box.body.setSize(10, 10, 0, 0)
    },
    update: function() {
        if (MainGame.showFPS) MainGame.textFPS.setText("FPS: " + game.time.fps);
        if (!MainGame.isPaused) {
            if (!MainGame.gameOver) {
                game.physics.arcade.collide(this.player, this.platforms);
                game.physics.arcade.overlap(this.player, this.coins, this.collectCoin, null, this);
                if (this.player.body.touching.down) this.player.animations.play("panda_run", 30, true);
                else {
                    this.player.animations.currentAnim.stop();
                    this.player.animations.currentAnim.frame =
                        21
                }
                this.player.body.velocity.x = 150;
                if (this.player.x > this.finishLine) this.winLevel();
                game.physics.arcade.overlap(this.player, this.spines, this.getSpline, null, this)
            }
            if (MainGame.canCheck)
                if (this.player.y > 450) this.loseLevel()
        }
    },
    goToReplay: function() {
        this.game.state.states.game.pauseBtn.visible = false;
        goChangeState("game")
    },
    goToLevelMenu: function() {
        this.game.state.states.game.pauseBtn.visible = false;
        goChangeState("levelmenu")
    },
    goToNextLevel: function() {
        this.game.state.states.game.pauseBtn.visible = false;
        var numLvl =
            this.game.state.states.levelmenu.level[6];
        if (this.game.state.states.levelmenu.level[7] != undefined) numLvl += this.game.state.states.levelmenu.level[7];
        if (numLvl < 20) {
            numLvl++;
            this.game.state.states.levelmenu.levelNum = numLvl;
            this.game.state.states.levelmenu.level = "level_" + numLvl;
            MainGame.isNextLevel = true
        }
        goChangeState("levelmenu")
    },
    winLevel: function() {
        MainGame.canCheck = false;
        MainGame.gameOver = true;
        game.tweens.pauseAll();
        this.player.animations.paused = true;
        this.player.body.gravity.y = 0;
        this.playerVelX = this.player.body.velocity.x;
        this.playerVelY = this.player.body.velocity.y;
        this.player.body.velocity.setTo(0, 0);
        this.fixedScreen.visible = true;
        this.groupScreen.visible = false;
        this.finalScreen = this.fixedScreen.add(game.add.group());
        this.finalScreen.add(game.add.sprite(130, 40, "ok_win"));
        button = this.finalScreen.add(game.add.button(185, 195, "button-replay", this.goToReplay));
        button.inputEnabled = true;
        button = this.finalScreen.add(game.add.button(235, 195, "button-play2", this.goToNextLevel));
        button.inputEnabled = true;
        button = this.finalScreen.add(game.add.button(335,
            195, "button-home", this.goToLevelMenu));
        button.inputEnabled = true;
        button = this.finalScreen.add(game.add.sprite(210, 255, "moregames_text"));
        button.inputEnabled = true;
        button.events.onInputDown.add(clickLogo, this);
        button.visible = false;
        button = this.finalScreen.add(game.add.button(282, 320, "btnGooglePlay", clickGooglePlay));
        button.inputEnabled = true;
        button.anchor.setTo(.5, .5);
        button.visible = false;
        this.finalScreen.add(game.add.sprite(195, 125, "starOff"));
        this.finalScreen.add(game.add.sprite(255, 125, "starOff"));
        this.finalScreen.add(game.add.sprite(315, 125,
            "starOff"));
        var numStars = 1;
        if (this.countStars > Math.floor(this.countCoins / 2)) numStars++;
        if (this.countStars === this.countCoins) numStars++;
        if (numStars > 0) {
            var add_star = this.finalScreen.add(game.add.sprite(195 + 28, 145 + 3, "starOn"));
            add_star.anchor.setTo(.5, .5);
            add_star.alpha = 0;
            var tw_1 = game.add.tween(add_star.scale).to({
                x: 1.6,
                y: 1.6
            }, 250, Phaser.Easing.Linear.None, true, 500).to({
                x: 1,
                y: 1
            }, 250, Phaser.Easing.Linear.None).start();
            game.add.tween(add_star).to({
                alpha: 1
            }, 400, Phaser.Easing.Back.Out, true, 500, false)
        }
        if (numStars >
            1) {
            var add_star = this.finalScreen.add(game.add.sprite(255 + 28, 145 + 3, "starOn"));
            add_star.anchor.setTo(.5, .5);
            add_star.alpha = 0;
            var tw_1 = game.add.tween(add_star.scale).to({
                x: 1.6,
                y: 1.6
            }, 250, Phaser.Easing.Linear.None, true, 1E3).to({
                x: 1,
                y: 1
            }, 250, Phaser.Easing.Linear.None).start();
            game.add.tween(add_star).to({
                alpha: 1
            }, 400, Phaser.Easing.Back.Out, true, 1E3, false)
        }
        if (numStars > 2) {
            var add_star = this.finalScreen.add(game.add.sprite(315 + 28, 145 + 3, "starOn"));
            add_star.anchor.setTo(.5, .5);
            add_star.alpha = 0;
            var tw_1 = game.add.tween(add_star.scale).to({
                x: 1.6,
                y: 1.6
            }, 250, Phaser.Easing.Linear.None, true, 1500).to({
                x: 1,
                y: 1
            }, 250, Phaser.Easing.Linear.None).start();
            game.add.tween(add_star).to({
                alpha: 1
            }, 400, Phaser.Easing.Back.Out, true, 1500, false)
        }
        this.finalScreen.x = -300;
        game.add.tween(this.finalScreen).to({
            x: 0
        }, 1E3, Phaser.Easing.Elastic.Out).start();
        var skok = localStorage["panda-" + this.game.state.states.levelmenu.level];
        if (skok > 0) {
            if (numStars > skok) localStorage["panda-" + this.game.state.states.levelmenu.level] = numStars
        } else localStorage["panda-" + this.game.state.states.levelmenu.level] =
            numStars;
        this.checkRekalama()
    },
    loseLevel: function() {
        MainGame.isMusicPlaying = false;
        MainGame.s_music.stop();
        playSound(1);
        MainGame.canCheck = false;
        MainGame.gameOver = true;
        game.tweens.pauseAll();
        this.player.animations.paused = true;
        this.player.body.gravity.y = 0;
        this.playerVelX = this.player.body.velocity.x;
        this.playerVelY = this.player.body.velocity.y;
        this.player.body.velocity.setTo(0, 0);
        this.fixedScreen.visible = true;
        this.groupScreen.visible = false;
        this.finalScreen = this.fixedScreen.add(game.add.group());
        this.finalScreen.add(game.add.sprite(130,
            90, "ok_lose"));
        button = this.finalScreen.add(game.add.button(230, 170, "button-replay", this.goToReplay));
        button.inputEnabled = true;
        button = this.finalScreen.add(game.add.button(290, 170, "button-home", this.goToLevelMenu));
        button.inputEnabled = true;
        this.finalScreen.y = -300;
        game.add.tween(this.finalScreen).to({
            y: 0
        }, 1E3, Phaser.Easing.Elastic.Out).start();
        this.checkRekalama()
    },
    checkRekalama: function() {
        if (MainGame.isGDVersion)
            if (MainGame.isGDapiLoaded) {
                MainGame.isGDfrom = 1;
                gdApi.showBanner()
            }
    },
    fnPause: function() {
        if (!game.sound.mute) {
            MainGame.isGoAway =
                true;
            game.sound.mute = true
        } else MainGame.isGoAway = false
    },
    fnResume: function() {
        if (MainGame.isGoAway) game.sound.mute = false
    },
    goPause: function() {
        if (MainGame.gameOver) return;
        MainGame.isPaused = !MainGame.isPaused;
        this.player.animations.paused = MainGame.isPaused;
        if (MainGame.isPaused) {
            game.tweens.pauseAll();
            this.player.body.gravity.y = 0;
            this.playerVelX = this.player.body.velocity.x;
            this.playerVelY = this.player.body.velocity.y;
            this.player.body.velocity.setTo(0, 0);
            this.fixedScreen.visible = true;
            this.groupScreen.alpha =
                1;
            this.groupScreen.x = -300;
            game.add.tween(this.groupScreen).to({
                x: 0
            }, 1E3, Phaser.Easing.Elastic.Out).start()
        } else {
            this.fixedScreen.visible = false;
            this.player.body.gravity.y = 800;
            this.player.body.velocity.x = this.playerVelX;
            this.player.body.velocity.y = this.playerVelY;
            var pauseTween = game.add.tween(this.groupScreen).to({
                x: 340,
                alpha: 0
            }, 300, Phaser.Easing.Linear.None).start();
            game.tweens.resumeAll()
        }
    },
    jumpGo: function() {
        if (MainGame.gameOver) return;
        if (this.game.input.x < 60 && this.game.input.y < 60) return;
        if (MainGame.isPaused) return;
        if (this.player.body.touching.down) {
            this.player.body.velocity.y = -350;
            this.canDoubleJump = true;
            this.jumpTimer = game.time.now + 700
        } else if (this.canDoubleJump)
            if (game.time.now < this.jumpTimer) {
                this.player.body.velocity.y = -350;
                this.canDoubleJump = false
            }
    },
    collectCoin: function(player, coin) {
        var t_spark = this.effects.add(game.add.sprite(coin.x + 17, coin.y + 17, "get_coin"));
        t_spark.animations.add("anim");
        t_spark.animations.play("anim", 30, false, true);
        t_spark.anchor.setTo(.5, .5);
        coin.kill();
        this.countStars++;
        this.windowStars.setText("x" +
            this.countStars)
    },
    getSpline: function(player, coin) {
        this.player.body.velocity.x = 50;
        this.player.body.velocity.y = -400;
        MainGame.gameOver = true;
        this.player.animations.paused = true;
        game.camera.follow(null)
    },
    render: function() {}
};