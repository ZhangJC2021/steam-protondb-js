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
	const STEAM_URL = `https://store.steampowered.com/api/appdetails?appids=${APP_ID}`;
	const TIER_BG = {
		native:   'green',
		platinum: 'rgb(180, 199, 220)',
 gold:     'rgb(207, 181, 59)',
 silver:   'white',
 bronze:   'rgb(205, 127, 50)',
 borked:   'red',
	};
	const TIER_CN = {
		native:   '原生',
		platinum: '白金',
		gold:     '金',
		silver:   '银',
		bronze:   '铜',
		borked:   '不可玩'
	};
	const TIER_TIP = {
		native:   '原生linux游戏',
		platinum: '开箱即用，完美运行',
		gold:     '经过调整后完美运行',
		silver:   '虽然有小问题，但总体上可玩',
		bronze:   '可以运行，但经常死机或存在影响游戏舒适的问题',
		borked:   '无法运行，或关键部分不可玩'
	};
	const TIER_RANK = { borked: 0, silver: 1, gold: 2, platinum: 3};

	function render(tier, data = {}) {
		const box = document.createElement('div');
		box.style.fontSize = '24px';
		box.style.padding = '8px 8px';
		box.style.textAlign = 'center';
		box.style.color = 'black';
		box.style.background = TIER_BG[tier] || 'none';
		box.title = TIER_TIP[tier] || `none`;

		const link = document.createElement('a');
		link.href = `https://www.protondb.com/app/${APP_ID}`;
		link.target = '_blank';
		link.textContent = `${TIER_CN[tier] || 'none'}`;
		link.style.color = 'black';
		link.style.textDecoration = 'none';
		box.appendChild(link);

		if (TIER_RANK[data.trendingTier] > TIER_RANK[tier]) {
			const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
			svg.setAttribute('viewBox', '0 0 24 24');
			svg.setAttribute('width', '32');
			svg.setAttribute('height', '32');
			svg.style.verticalAlign = 'middle'
			svg.style.marginLeft = '4px';
			svg.innerHTML = '<path d="m16 6 2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"></path>';
			box.appendChild(svg);
		}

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
			const [steamInfo, protonData] = await Promise.all([
				gmJSON(STEAM_URL).catch(() => null),
															  gmJSON(PROTON_URL).catch(() => null),
			]);
			const hasLinux = steamInfo?.[APP_ID]?.data?.platforms?.linux;
			if (hasLinux) {
				render('native', protonData || {})
			} else if (protonData) {
				render(protonData.tier, protonData);
			} else {
				console.log('no data');
			}
		} catch (e) {
			console.log('JSON failed', e.message);
		}
	}


	main();
})();
