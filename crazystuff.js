var BANNERS_COOLDOWN_MS = 30000;

var available_slots = MOBILE_DEVICE ? 
	[
		[300, 250, "300x250"],
		[320, 100, "320x100"],
		[320, 50, "320x50"]
	] 
	:
	[
		[300, 250, "300x250"]
	]
	;

var __cg_banners_last_spawn = {};

var crazysdk = CrazyGames.CrazySDK.getInstance();
crazysdk.init();
		
crazysdk.addEventListener('bannerError', (event) => {
	console.log(`Banner render error: ${event.error}`);
});

crazysdk.addEventListener('bannerRendered', (event) => {
	console.log(`Banner for container ${event.containerId} has been rendered!`);
	$("#" + event.containerId).css("display", "flex"); // FIXME: crazysdk removes display property for some reason
});

function JS_ShowCrazyGamesVideoAd(type, on_finish) {
	if (!CrazyGames) {
		trace("Error: CrazyGames SDK not loaded");
		on_finish(false);
		return;
	}
	
	type = type === "rewarded" ? "rewarded" : "midgame";
			
	function remove_listeners() {
		crazysdk.removeEventListener('adStarted', on_started);
		crazysdk.removeEventListener('adError', on_error);
		crazysdk.removeEventListener('adFinished', on_finished);
	}
	
	function on_started() {
		trace("crazygames video ad started");
	}
	
	function on_error() {
		trace("crazygames video ad error");
		remove_listeners();
		on_finish(false);
	}
	
	function on_finished() {
		trace("crazygames video ad finished");
		remove_listeners();
		on_finish(true);
	}

	crazysdk.addEventListener('adStarted', on_started);
	crazysdk.addEventListener('adError', on_error);
	crazysdk.addEventListener('adFinished', on_finished);

	crazysdk.requestAd(type);
	trace("crazygames video ad requested, type:", type);
}

function SpawnBannerShow(rewarded, midblock_size, full_size, second_size, landscape, ExitIframe) {
	var miblock_size_ratio = midblock_size / full_size;

	var crazybox_html =
		'<div id="crazybox" style="position: absolute; display: flex; width: 100vw; height: 100vh; pointer-events: none;">' +
			'<div style="flex: 1 1 0px; min-width: 0; min-height: 0;">' +
				'<div id="crazybox-slot1" style="display: flex; height: 100%; width: 100%; justify-content: center; align-items: center;"></div>' +
			'</div>' +
			'<div id="crazybox-slot-mid" style="flex: 0; flex-basis: 30vw;">' +
				'<div style="display: flex; height: 100%; width: 100%; justify-content: center; align-items: center;">' +
					'<a href="#" id="continuebtn" class="ContinueBtn" style="visibility:hidden;pointer-events:all;margin-bottom:-70vh;" onclick="OnContinue()">...</a>' +
				'</div>' +
			'</div>' +
			'<div style="flex: 1 1 0px; min-width: 0; min-height: 0;">' +
				'<div id="crazybox-slot2" style="display: flex; height: 100%; width: 100%; justify-content: center; align-items: center;"></div>' +
			'</div>' +
		'</div>';
		
	$(document.body).append(crazybox_html);

	Object.assign(document.getElementById('crazybox-slot-mid').style, {
		"flex-basis": Math.round(miblock_size_ratio * 100.0) + (landscape ? 'vw' : 'vh')
	});

	Object.assign(document.getElementById('crazybox').style, {
		"flex-direction": landscape ? 'row' : 'column'
	});

	function wait_and_exit_with_countdown() {
		setTimeout(function () {
			var start_time_ms = (new Date()).getTime();
			var total_time_ms = 25000;

			var countdown_timer = setInterval(function () {
				var remains_ms = Math.max(0, total_time_ms - ((new Date()).getTime() - start_time_ms));
				var remains_sec = (remains_ms / 1000) | 0;
				document.getElementById('continuebtn').innerHTML = 'Continue (' + remains_sec + ') >>>';
			}, 100);

			function exit_iframe() {
				clearTimeout(auto_return_timer);
				clearInterval(countdown_timer);
				ExitIframe(true);
			}

			var auto_return_timer = setTimeout(function () {
				exit_iframe();
			}, total_time_ms);

			window.OnContinue = function () {
				exit_iframe();
			};

			document.getElementById('continuebtn').style.visibility = 'visible';
		}, 4000);
	}

	function wait_and_exit() {
		setTimeout(function () {
			ExitIframe(true);
		}, rewarded ? (10000 + Math.random() * 3000) : (5500 + Math.random() * 2000));
	}

	

	var main_idx = landscape ? 0 : 1;
	var second_idx = landscape ? 1 : 0;
	var main_space = (full_size - midblock_size) / 2;
	
	var now_time = (new Date()).getTime();

	for (var i = 0; i < available_slots.length; ++i) {
		var slot = available_slots[i];
		var type = slot[2];
		var last_call_time = __cg_banners_last_spawn[type] || -Infinity;

		if (slot[main_idx] <= main_space && slot[second_idx] <= second_size && (now_time - last_call_time) > BANNERS_COOLDOWN_MS) {
			crazysdk.requestBanner([
				{
					containerId: 'crazybox-slot1',
					size: slot[2]
				},
				{
					containerId: 'crazybox-slot2',
					size: slot[2]
				}
			]);
			__cg_banners_last_spawn[type] = now_time;

			if (landscape)
				wait_and_exit_with_countdown();
			else
				wait_and_exit();

			return;
		}
	}

	ExitIframe(false);
}

function JS_ShowCrazyGamesVideoAd(type, on_finish) {
	if (!CrazyGames) {
		trace("Error: CrazyGames SDK not loaded");
		on_finish(false);
		return;
	}
	
	type = type === "rewarded" ? "rewarded" : "midgame";
			
	function remove_listeners() {
		crazysdk.removeEventListener('adStarted', on_started);
		crazysdk.removeEventListener('adError', on_error);
		crazysdk.removeEventListener('adFinished', on_finished);
	}
	
	function on_started() {
		trace("crazygames video ad started");
	}
	
	function on_error() {
		trace("crazygames video ad error");
		remove_listeners();
		on_finish(false);
	}
	
	function on_finished() {
		trace("crazygames video ad finished");
		remove_listeners();
		on_finish(true);
	}

	crazysdk.addEventListener('adStarted', on_started);
	crazysdk.addEventListener('adError', on_error);
	crazysdk.addEventListener('adFinished', on_finished);

	crazysdk.requestAd(type);
	trace("crazygames video ad requested, type:", type);
}

function JS_ShowCrazyGames2VideoAd(type, on_finish) {
	if (!CrazyGames) {
		trace("Error: CrazyGames SDK not loaded");
		on_finish(false);
		return;
	}
	
	var landscape = window.innerWidth >= window.innerHeight;
	var main_size = landscape ? window.innerWidth : window.innerHeight;
	var second_size = landscape ? window.innerHeight : window.innerWidth;

	SpawnBannerShow(type === "rewarded", main_size * 0.33, main_size, second_size, landscape, function (success) {
		$('#crazybox').remove();
		on_finish && on_finish(success);
	});
}

function JS_ShowVideoAd(on_finish) {
	console.log('JS_ShowVideoAd');
	
	function ready_to_play(success) {
		trace('crazysdk.gameplayStart()');
		crazysdk.gameplayStart();
		
		on_finish(success);
	}
	
	var start_time = new Date().getTime();
	JS_ShowCrazyGamesVideoAd('midroll', function () {
		var end_time = new Date().getTime();
		if (end_time - start_time < 3000)
			JS_ShowCrazyGames2VideoAd('midroll', ready_to_play);
		else
			ready_to_play(true);
	});
}
