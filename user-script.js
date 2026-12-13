// ==UserScript==
// @name         Steam Game ProtonDB compatibility
// @namespace    https://github.com/ZhangJC2021
// @version      2026-12-13
// @description  Display ProtonDB compatibility on Steam game pages
// @author       ZhangJC2021
// @match        https://store.steampowered.com/app/*
// @icon         https://www.protondb.com/favicon.ico
// @grant        none
// ==/UserScript==

(function() {
	'use strict';

	function gmText(url) {
		return new Promise((resolve, reject) =>{
			GM_xmlhttpRequest({
				method: 'GET', url, timeout: 12000,
				headers: { 'Accept': 'text/html'},
				onload: r => (r.status >= 200 && r.status < 300)
					? resolve(r.responseText)
					: reject(new Error(`HTTP ${r.status}`)),
				onerror: () => reject(new Error('Network Error')),
				ontimeout: () => reject(new Error('Timeout')),
			});
		});
	}
	

})();
