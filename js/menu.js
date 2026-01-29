MainGame.MainMenu = function (game) {
	this.music = null;
	this.playButton = null;
	this.playGooglePlay = null;
    this.soundsButton = null;
    this.optionsButton = null;
	this.background = null;
};

MainGame.MainMenu.prototype = {
	create: function () {
		this.background = this.add.sprite(0, 0, 'menu-background');
		
        this.playButton = this.add.button(445, 240, 'button-play', this.startGame, this);
        this.playButton.anchor.setTo(0.5, 0.5);
		
        game.add.tween(this.playButton.scale).to({ x: 1.1, y: 1.1 }, 630, Phaser.Easing.Linear.None)
            .to({ x: 1, y: 1}, 630, Phaser.Easing.Linear.None)
            .loop()
            .start();
			
        // this.playGooglePlay = this.add.button(445, 310, 'btnGooglePlay', clickGooglePlay, this);
        // this.playGooglePlay.anchor.setTo(0.5, 0.5);

        this.soundsButton = this.add.button(40, 275, 'button-sound1', muteSounds, this);
        this.soundsButton.anchor.setTo(0.5, 0.5);
		if(MainGame.isMusicMuted) this.soundsButton.loadTexture('button-sound2');
		
        this.optionsButton = this.add.button(90, 275, 'button-options', this.showCredits, this);
        this.optionsButton.anchor.setTo(0.5, 0.5);
		
		playMusic();
		
        // var logo = game.add.sprite(195, 290, 'logoA10');
		// logo.scale.setTo(0.8, 0.8);
        // logo.inputEnabled = true;
        // logo.events.onInputDown.add(clickLogo,this);
		
        // logo = game.add.sprite(10, 310, 'moregames_text');
		// //logo.scale.setTo(0.8, 0.8);
        // logo.inputEnabled = true;
        // logo.events.onInputDown.add(clickLogo,this);
	},

	update: function () {

	},

	startGame: function (pointer) {
		this.playButton.inputEnabled = false;
			if(MainGame.isGDVersion) {
				if(MainGame.isGDapiLoaded){
					MainGame.isGDfrom = 0;
					gdApi.showBanner();
				}else{
					initGDAPI();
				}
			}else{
				goToState('levelmenu');
			}
	},

    showCredits: function() {
		goToState('credits');
    }
};
