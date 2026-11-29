// ==UserScript==
// @name ULTRAbc
// @namespace https://www.bondageprojects.com/
// @version 6.5
// @description Everything you'll ever need for BC
// @author Nemesea
// @match https://*.bondageprojects.elementfx.com/R*/*
// @match https://*.bondageprojects.elementfx.com/dev/*
// @match https://*.bondage-europe.com/R*/*
// @match https://*.bondage-europe.com/dev/*
// @match https://*.bondageeurope.com/R*/*
// @match https://*.bondageeurope.com/dev/*
// @match https://*.bondageprojects.com/R*/*
// @match https://*.bondage-asia.com/club/R*
// @match https://*.bondage-asia.com/dev/*
// @icon data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant none
// @run-at document-end
// ==/UserScript==
setTimeout(
	function () {
			let n = document.createElement("script");
			n.setAttribute("language", "JavaScript");
			n.setAttribute("crossorigin", "anonymous");
			n.setAttribute("src", "https://tetris245.github.io/ultrabc.github.io/ULTRAbc.js?_=" + Date.now());
			n.onload = () => n.remove();
			document.head.appendChild(n);
	}, 
        10000
);
