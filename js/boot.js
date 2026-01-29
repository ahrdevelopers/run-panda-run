MainGame.Boot = function (game) {
};

MainGame.Boot.prototype = {
    preload: function () {
        this.load.image('preloaderBackground', 'assets/loading_off.png?r=1');
        this.load.image('preloaderBar', 'assets/loading_on.png?r=1');
		this.load.image('logoA10','assets/A10_200x62.png');
		this.load.image('logoA10_s','assets/A10_100x31.png');
    },

    create: function () {
		var text = game.add.text(0, 0, "", MainGame.style);
		text.destroy();
		
        this.input.maxPointers = 1;
        //this.stage.disableVisibilityChange = true;
		this.game.raf.forceSetTimeOut = true;

        if (this.game.device.desktop)
        {
            this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
            //this.scale.minWidth = 480;
            //this.scale.minHeight = 260;
            //this.scale.maxWidth = 1024;
            //this.scale.maxHeight = 768;
            this.scale.pageAlignHorizontally = true;
            //this.scale.pageAlignVertically = true;
            this.scale.setScreenSize(true);
        }
        else
        {
            this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
            /*this.scale.minWidth = 480;
            this.scale.minHeight = 260;
            this.scale.maxWidth = 1024;
            this.scale.maxHeight = 768;*/
            this.scale.pageAlignHorizontally = true;
            //this.scale.pageAlignVertically = true;
            this.scale.forceOrientation(true, false);
            //this.scale.hasResized.add(this.gameResized, this);
            this.scale.enterIncorrectOrientation.add(this.enterIncorrectOrientation, this);
            this.scale.leaveIncorrectOrientation.add(this.leaveIncorrectOrientation, this);
            this.scale.setScreenSize(true);
        }

        this.state.start('preloader');
		
        this.game.onPause.add(this.onGamePause, this);
        this.game.onResume.add(this.onGameResume, this);
		
		MainGame.reklamaTimer = 0;
    },
	
    onGamePause: function() {
        trace('onGamePause');
        if(!game.sound.mute){
            MainGame.isGoAway = true;
            game.sound.mute = true;
        }else{
            MainGame.isGoAway = false;
        }
    },

    onGameResume: function() {
        trace('onGameResume');
        if(MainGame.isGoAway){
            game.sound.mute = false;
        }
    },

    /*gameResized: function (width, height) {

    },*/

    enterIncorrectOrientation: function () {
        MainGame.orientated = false;
        document.getElementById('orientation').style.display = 'block';

    },

    leaveIncorrectOrientation: function () {
        MainGame.orientated = true;
        document.getElementById('orientation').style.display = 'none';
    }
};