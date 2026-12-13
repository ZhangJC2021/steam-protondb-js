// ==UserScript==
// @name         Steam Game ProtonDB compatibility
// @namespace    https://github.com/ZhangJC2021
// @version      2026-12-13
// @description  Display ProtonDB compatibility on Steam game pages
// @author       ZhangJC2021
// @match        https://store.steampowered.com/app/*
// @icon         https://www.protondb.com/favicon.ico
// @grant        GM_xmlhttpRequest
// @connect      www.protondb.com
// @connect      store.steampowered.com
// @run-at       document-idle
// ==/UserScript==

(function() {
	'use strict';

	const m = location.pathname.match(/\/app\/(\d+)/);
	if (!m) return;
	const APP_ID = m[1];
	const PROTON_URL = `https://www.protondb.com/api/v1/reports/summaries/${APP_ID}.json`;
	const TIER_BG = {
		platinum: 'rgb(180, 199, 220)',
 gold:     'rgb(207, 181, 59)',
 silver:   'white',
 borked:   'red',
	};

	function render(data) {
		const box = document.createElement('div');
		box.textContent = `${data.tier.toUpperCase()}`;
		box.style.cssText = 'font-size: 16px';
		box.style.padding = '8px 8px';
		box.style.textAlign = 'center';
		box.style.color = 'black';
		box.style.background = TIER_BG[data.tier] || 'none';
		const anchor = document.querySelector('#glanceMidCtn');
		anchor ? anchor.appendChild(box) : document.body.appendChild(box);
	}

	function gmJSON(url) {
		return new Promise((resolve, reject) => {
			GM_xmlhttpRequest({
				method: 'GET', url, timeout: 12000,
				headers: { 'Accept': 'application/json' },
				onload: r => {
					if (r.status < 200 || r.status >= 300) return reject(new Error(`HTTP ${r.status}`));
					try { resolve(JSON.parse(r.responseText)); }
					catch { reject(new Error('JSON parsing failed')); }
				},
				onerror: () => reject(new Error('Network error')),
							  ontimeout: () => reject(new Error('Timeout')),
			});
		});
	}

	async function main() {
		try {
			const data = await gmJSON(PROTON_URL);
			render(data);
		} catch (e) {
			console.log('JSON failed', e.message);
		}
	}


	main();
})();
