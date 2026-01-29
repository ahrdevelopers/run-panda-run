MainGame.LevelMenu = function (game) {
	this.music = null;
	this.backButton = null;
	this.level = null;
	this.levelNum = null;
};

MainGame.LevelMenu.prototype = {
	create: function () {
        this.background = this.add.sprite(0, 0, 'lvl-background');

        this.backButton = this.add.button(35, 35, 'button-back', this.showMenu, this);
        this.backButton.anchor.setTo(0.5, 0.5);

        var button = this.add.button(501, 35, 'button-sound1', muteSounds, this);
        button.anchor.setTo(0.5, 0.5);
		if(MainGame.isMusicMuted) button.loadTexture('button-sound2');

        var maxLevel = 0;
        var button;

        var posY = -20;
        var posX = 268;

        for (var j = 1; j <= 20; j++) {
            if (localStorage["panda-" + 'level_' + j] > 0) {
                maxLevel++;
            }
        }
		
        var txt;

        for (var i = 1; i <= 20; i++) {
            if ((i-1) % 5 === 0) {
                posY += 75;
            }

            posX = 108 + ((i-1) % 5) * 80;
			
            if((i-1) <= maxLevel){
                button = this.game.add.button(posX, posY, 'button-lvl1', this.startGame, this);
            }else{
				button = this.game.add.button(posX, posY, 'button-lvl1', this.startGameNo, this);
			}
			
			button.anchor.setTo(0.5, 0.5);
			button.level = 'level_' + i;
			button.levelNum = i;
			
			var skok = localStorage["panda-" + button.level];

			if (skok > 0) {
				button.loadTexture('button-lvl2');
				var strst = game.add.sprite(posX+3, posY + 12, 'stars000'+skok);
				strst.anchor.setTo(0.5, 0.5);
			}

            if((maxLevel < 20) && (i === (maxLevel+1))){
                button.loadTexture('button-lvl2');
            }
        }

        this.game.add.sprite(95, 52-20, 'numbers');
		
		playMusic();
		
        // var logo = game.add.sprite(10, 315, 'logoA10');
		// logo.scale.setTo(0.5, 0.5);
        // logo.inputEnabled = true;
        // logo.events.onInputDown.add(clickLogo,this);

        // logo = game.add.sprite(370, 320, 'moregames_text');
		// //logo.scale.setTo(0.8, 0.8);
        // logo.inputEnabled = true;
        // logo.events.onInputDown.add(clickLogo,this);
	},

	update: function () {

	},
	
	startGameNo: function (pointer) {
		
	},

	startGame: function (button) {
        this.game.state.states.levelmenu.level = button.level;
        this.game.state.states.levelmenu.levelNum = button.levelNum;
		goToState('game');
	},


    showMenu: function () {
        //this.game.state.start('mainmenu');
		goToState('menu');
    }
};
