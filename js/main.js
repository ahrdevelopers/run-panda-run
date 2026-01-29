var game = new Phaser.Game(536, 356, Phaser.CANVAS);

setTimeout(function() {
    game.state.add('boot', MainGame.Boot, true);
    game.state.add('preloader', MainGame.Preloader);
    game.state.add('menu', MainGame.MainMenu);
    game.state.add('credits', MainGame.Credits);
    game.state.add('intro', MainGame.Intro);
    game.state.add('levelmenu', MainGame.LevelMenu);
    game.state.add('game', MainGame.Game);
}, 1);

var gameMusic;

function initGDAPI() {
	(function(i,s,o,g,r,a,m){
			i['GameDistribution']=r;i[r]=i[r]||function(){(i[r].q=i[r].q||[]).push(arguments)};i[r].l=1*new Date();a=s.createElement(o);m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a, m);
		})(window, document, 'script', '//html5.api.gamedistribution.com/libs/gd/api.js', 'gdApi');
		
		
	var settings = {
		gameId: "1e9f07be473e424d8c3603ce69918333",
		userId: "25FAF025-4828-439B-A457-EBDAA0CEB168-s1",
		resumeGame: resumeGame,
		pauseGame: pauseGame,
		onInit: function (data) {
			console.log("Init:"+data);
			MainGame.isGDapiLoaded = true;
		},
		onError: function (data) {
			console.log("Error:"+data);
		}
	};
	
	function resumeGame() {
		console.log("resume");
		if(!MainGame.isMusicMuted) game.sound.mute = false;
		if(MainGame.isGDfrom == 0){
			goToState('levelmenu');
		}
	}

	function pauseGame() {
		console.log("Pause game");
        if(!MainGame.isMusicMuted) game.sound.mute = true;
	}

	gdApi(settings);
}

var MainGame = {
	isGDVersion: true,
	isGDapiLoaded: false,
	isGDfrom: 0,
	isGoAway:false,
	isMusicPlaying:false,
    s_music: null,
    s_sounds1: null,
    s_sounds2: null,
    orientated: false,
	isMusicMuted: false,
	isPaused: false,
	canCheck: true,
	nextState:null,
	isNextLevel:false,
	fadeColor: 0x000000,
	textFPS: null,
	showFPS: false,
	gameOver: false,
	reklamaTimer: null,
	style : { font: "24px dereza_boldregular", fill: "#ffffff", align: "center" },
};

function showFps(){
	game.time.advancedTiming = true;
    MainGame.textFPS = game.add.text(20, 70, "FPS", {
        font: "25px Arial",
        fill: "#FFFFFF",
        align: "center"
    });
}

function trace(a) {
	console.log(a);
}

function clickLogo(){
    // var win = window.open("http://a10.com", '_blank');
    // win.focus();
}

function clickGooglePlay(){
    var win = window.open("https://play.google.com/store/apps/details?id=com.spilgames.runpandarun&hl=en", '_blank');
    win.focus();
}

function clearGame(){
    game.tweens.removeAll();
    goToState('levelmenu');
}


function goToState(pNextState) {
    game.tweens.removeAll();
	
    var spr_bg = this.game.add.graphics(0, 0);
    spr_bg.beginFill(MainGame.fadeColor, 1);
    spr_bg.drawRect(0, 0, this.game.width, this.game.height);
    spr_bg.alpha = 0;
    spr_bg.endFill();

    MainGame.nextState = pNextState;

    var s = this.game.add.tween(spr_bg)
    s.to({ alpha: 1 }, 400, null)
    s.onComplete.add(this.changeState, this)
    s.start();
}

function goChangeState(pNextState) {
    game.tweens.removeAll();
	
    var spr_bg = this.game.state.states.game.fixedScreen.add(this.game.add.graphics(0, 0));
    spr_bg.beginFill(MainGame.fadeColor, 1);
    spr_bg.drawRect(0, 0, this.game.width, this.game.height);
    spr_bg.alpha = 0;
    spr_bg.endFill();

    MainGame.nextState = pNextState;

    var s = this.game.add.tween(spr_bg)
    s.to({ alpha: 1 }, 400, null)
    s.onComplete.add(this.changeState, this)
    s.start();
}

function changeState(){
    this.game.state.start(MainGame.nextState);
    if(MainGame.isNextLevel){
        this.game.state.start('game');
    }
    this.fadeOut();
}

function fadeOut () {
    var spr_bg = this.game.add.graphics(0, 0);
    spr_bg.beginFill(MainGame.fadeColor, 1);
    spr_bg.drawRect(0, 0, this.game.width, this.game.height);
    spr_bg.alpha = 1;
    spr_bg.endFill();
    game.add.tween(spr_bg).to({ alpha: 0 }, 300, Phaser.Easing.Linear.None).start();
}

function clearSaves() {
    for (var i = 1; i <= 20; i++) {
        localStorage["panda-level_" + i] = null;
    }
}

function muteSounds(btn) {
    if(game.sound.mute) {
        btn.loadTexture('button-sound1');
    }else{
        btn.loadTexture('button-sound2');
    }
    game.sound.mute = !game.sound.mute;
    MainGame.isMusicMuted = game.sound.mute;
}

function playMusic() {
    if (MainGame.isMusicPlaying === true) {
        return;
    }
    MainGame.s_music.play('',0,1,true);
	MainGame.isMusicPlaying = true;
}

function playSound(num){
	switch (num){
		case 1: MainGame.s_sounds1.play(); break;
		case 2: MainGame.s_sounds2.play(); break;
	}
}