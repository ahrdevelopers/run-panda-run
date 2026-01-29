// mocking the old SPI API
var GameAPI = {
    GameBreak: {
        request: function(pauseCb, resumeCb) {
            // AdHandler.showAd(resumeCb);
            resumeCb()
        },

        isAvailable: function() {
            return false;
        },
        reward: function(pauseCb, resumeCb) {
            resumeCb()
        },
    },
    loadApi: function(cb){
        cb()
    },
    Branding: {
        getSplashScreen: () => {
            return {
                action: null,
                show: false,
            }
        },
        displaySplashScreen: (_splashCb) => { _splashCb()},
        getLink: () => {
            return {
                image: null,
                action: () => {}
            }
        },
        getLogo: () => {
            return {
                image: null
            }
        }                
    },
    Award: {
        submit: (_score) => {},
    },
    Score: {
        submit: (_score) => {},
    },
    Branding: {
        getLogo: () => {
            return {
                image: null
            }
        } ,
        getLink: () => {
            return {
                image: null,
                action: () => {}
            }
        },
    },
    loadAPI: function(cb){
        let instance = {
            version: '1.0',
            Score: {
                submit: (_score) => {},
            },
            GameBreak: {
                request: function(pauseCb, resumeCb) {
                    // AdHandler.showAd(resumeCb);
                    resumeCb()
                },
        
                isAvailable: function() {
                    return false;
                },
                reward: function(pauseCb, resumeCb) {
                    resumeCb()
                },
            },
            Branding: {
                getSplashScreen: () => {
                    return {
                        action: null,
                        show: false,
                    }
                },
                displaySplashScreen: (_splashCb) => { _splashCb()},
                getLink: () => {
                    return {
                        image: null,
                        action: () => {}
                    }
                },
                getLogo: () => {
                    return {
                        image: null
                    }
                }
            }
        }
        cb(instance)
    }
}
