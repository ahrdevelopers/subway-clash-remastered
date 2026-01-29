(function(){
    // window.CrazyGames.CrazySDK.getInstance
    ClonerLog || (ClonerLog = console.log);
    ClonerTrace || (ClonerTrace = console.trace);

    window.CrazyGames = {
        CrazySDK: class {
            static instance = null;
            static getInstance() {
                if (!this.instance) {
                    this.instance = new this();
                }
                return this.instance;
            }

            constructor() {
                this.initState = 0; // UNINITIALIZED
                this.eventListeners = {}
            }

            init() {
                ClonerLog("CrazyGames.CrazySDK.init", arguments);
                this.initState = 1;
                const msg = {
                    type: "init",
                    data: {
                        version: "1.30.0",
                        sdkType: "js"
                    }
                };
                window.parent.postMessage(msg, "*");
                setTimeout(() => {
                    ClonerLog("CrazyGames.CrazySDK.init.initialized");
                    this.initState = 2;
                    this.callEvent("initialized", {
                        userInfo: { name: "TestUser", country: "VN" },
                        rafvertizingUrl: "https://fafvertizing.crazygames.com/v12.12/rafvertizing.js",
                        useTestAds: false
                    });
                }, 1000);
            }

            requestAd() {
                ClonerLog("CrazyGames.CrazySDK.requestAd", arguments);
                this.callEvent("adStarted", {});
                ClonerAd(()=> {
                    this.callEvent("adFinished", {});
                });
            }

            gameplayStart() {
                ClonerLog("CrazyGames.CrazySDK.gameplayStart", arguments);
                window.parent.postMessage({ type: "gameplayStart" }, "*");
            }
            gameplayStop() {
                ClonerLog("CrazyGames.CrazySDK.gameplayStop", arguments);
                window.parent.postMessage({ type: "gameplayStop" }, "*");
            }

            addEventListener(eventName, callback) {
                if (!this.eventListeners[eventName]) {
                    this.eventListeners[eventName] = [];
                }
                this.eventListeners[eventName].push(callback);
                ClonerLog("CrazyGames.CrazySDK.addEventListener", eventName, arguments);
            }

            removeEventListener(eventName, callback) {
                ClonerTrace("CrazyGames.CrazySDK.removeEventListener", eventName, arguments);
                if (!this.eventListeners[eventName]) return;
                this.eventListeners[eventName] = this.eventListeners[eventName].filter(
                    fn => fn !== callback
                );
            }

            callEvent(eventName, data) {
                ClonerLog("CrazyGames.CrazySDK.callEvent", eventName, arguments);
                const list = this.eventListeners[eventName];
                if (list) list.forEach(fn => fn(data));
            }
        },

        CrazyAdType: { midgame: "midgame", rewarded: "rewarded" },
        CrazyEventType: { adStarted: "adStarted", adFinished: "adFinished" }
    };
})();
