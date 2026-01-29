MainGame.Credits = function (game) {
    this.game = game;
};

MainGame.Credits.prototype = {
    preload: function() {
        //
    },

    create: function () {
		this.background = this.add.sprite(0, 0, 'lvl-background');
		
        var button = this.game.add.button(268, 650, 'button-back2', this.showMenu, this, 2, 1, 0);
        button.anchor.setTo(0.5, 0.5);
		
		var text = game.add.sprite(268, 178-30, 'credits_text');
        text.anchor.setTo(0.5, 0.5);

        this.backButton = this.add.button(35, 35, 'button-back', this.showMenu, this);
        this.backButton.anchor.setTo(0.5, 0.5);

        var button = this.add.button(501, 35, 'button-sound1', muteSounds, this);
        button.anchor.setTo(0.5, 0.5);
		if(MainGame.isMusicMuted) button.loadTexture('button-sound2');

        // var logo = game.add.sprite(200, 290, 'logoA10');
		// logo.scale.setTo(0.8, 0.8);
        // logo.inputEnabled = true;
        // logo.events.onInputDown.add(clickLogo,this);
    },

    showMenu: function () {
		goToState('menu');
    }
}
