MainGame.Preloader = function (game) {
	this.background = null;
	this.preloadBar = null;
	this.ready = false;
};

MainGame.Preloader.prototype = {
	preload: function () {
		game.stage.backgroundColor = '#0E93CB';
		
		this.background = this.add.sprite(this.world.centerX-205, this.world.centerY-25, 'preloaderBackground');
		
        this.preloadBar = this.add.sprite(this.world.centerX-205, this.world.centerY-25, 'preloaderBar');
        this.load.setPreloadSprite(this.preloadBar);

		game.load.audio('menu-music', ['assets/audio/music.m4a', 'assets/audio/music.ogg']);
		game.load.audio('gameover-sfx', ['assets/audio/game_over.wav']);

		game.load.image('button-home','assets/buttons/btn_home.png');
		game.load.image('button-play','assets/buttons/btn_play.png');
		game.load.image('button-play2','assets/buttons/btn_play2.png');
        game.load.image('button-options','assets/buttons/btn_options.png');
		game.load.image('button-pause','assets/buttons/btn_pause.png');
		game.load.image('button-sound1','assets/buttons/btn_sound1.png');
		game.load.image('button-sound2','assets/buttons/btn_sound2.png');
		game.load.image('button-replay','assets/buttons/btn_replay.png');
		
		game.load.image('starOn','assets/buttons/star_on.png');
		game.load.image('starOff','assets/buttons/star_off.png');
		
		game.load.image('heart','assets/buttons/heart.png');
		game.load.image('credits_text','assets/backgrounds/credits_text.png?r=1');
		game.load.image('moregames_text','assets/backgrounds/moregames.png?r=1');
		
        //level menu
        game.load.image('button-back','assets/buttons/btn_back.png');
        game.load.image('button-lvl1','assets/buttons/btn_lvl1.png?r=1');
        game.load.image('button-lvl2','assets/buttons/btn_lvl2.png?r=1');
        game.load.image('stars0001','assets/buttons/stars0001.png');
        game.load.image('stars0002','assets/buttons/stars0002.png');
        game.load.image('stars0003','assets/buttons/stars0003.png');
        game.load.image('numbers','assets/buttons/numbers.png');
		
		game.load.image('game-background', 'assets/backgrounds/background.png');
		game.load.image('menu-background', 'assets/backgrounds/menu.png?r=1');
		game.load.image('lvl-background', 'assets/backgrounds/lvlmenu.png');
		game.load.image('fog-background', 'assets/backgrounds/fog.png');
		game.load.image('ok_pause', 'assets/backgrounds/ok_pause.png?r=2');
		game.load.image('ok_win', 'assets/backgrounds/ok_win.png?r=2');
		game.load.image('ok_lose', 'assets/backgrounds/ok_lose.png?r=1');
		
		game.load.image('ground', 'assets/entities/platform.png?r=2');
		game.load.image('coin', 'assets/entities/coin.png?r=1');
		game.load.image('spines1', 'assets/entities/spines1.png?r=1');
		game.load.image('spines2', 'assets/entities/spines2.png?r=1');
		game.load.atlasJSONHash('panda', 'assets/entities/panda.png', 'assets/entities/panda.json');
		game.load.atlasJSONHash('get_coin', 'assets/entities/get_coin.png', 'assets/entities/get_coin.json');
		
        for (var i = 1; i <= 20; i++) {
            game.load.tilemap('level_'+i, 'assets/maps/level_' + i + '.json?r=' + Math.random(), null, Phaser.Tilemap.TILED_JSON);
        }
        game.load.image('tile-set', 'assets/tiles/tile_background.png');
		
		game.load.image('splashImage','assets/Splash_Image.png');
		game.load.image('btnGooglePlay','assets/btn_google_play.png?r=3');
	},

	create: function () {
		//game.stage.backgroundColor = '#0E93CB';
		//
		MainGame.s_sounds1 = game.add.audio('gameover-sfx');
		MainGame.s_music = game.add.audio('menu-music', 1, true);
		this.preloadBar.cropEnabled = false;
		//
        // var logo = game.add.sprite(200, 270, 'logoA10');
		// logo.scale.setTo(0.8, 0.8);
        // logo.inputEnabled = true;
        // logo.events.onInputDown.add(clickLogo,this);
	},

	update: function () {
		if (this.cache.isSoundDecoded('menu-music') && this.ready == false)
		{
			this.ready = true;
			this.state.start('intro');
		}
	}
};
