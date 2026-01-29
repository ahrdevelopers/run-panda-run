MainGame.Intro = function (game) {
    this.game = game;
};

MainGame.Intro.prototype = {

    preload: function() {
        //
    },

    create: function () {
        game.stage.backgroundColor = '#0E93CB';

        // var logo = this.game.add.sprite(this.game.world.centerX, this.game.world.centerY, 'splashImage');
        // logo.anchor.setTo(0.5, 0.5);
        // logo.scale.setTo(0.4, 0.4);

        // game.input.onDown.add(clickLogo, this);

        window.setTimeout(function() {
            this.game.state.start('menu');
        }, 2000);//2000
    }
}
