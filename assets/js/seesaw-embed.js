/*
	Page side of the seesaw animation on Research.html.
	Messages, animation to page: seesaw:ready, seesaw:expand, seesaw:collapse.
	Messages, page to animation: seesaw:state with the field expanded.
*/

(function () {
	'use strict';

	var figure = document.querySelector('.seesaw-figure');
	if (!figure) return;
	var frame = figure.querySelector('.seesaw-frame');

	var backdrop = document.createElement('div');
	backdrop.className = 'seesaw-backdrop';
	figure.appendChild(backdrop);

	var expanded = false;

	function report() {
		if (frame.contentWindow) {
			frame.contentWindow.postMessage({ type: 'seesaw:state', expanded: expanded }, '*');
		}
	}

	function set(on) {
		expanded = on;
		figure.classList.toggle('is-expanded', on);
		report();
	}

	window.addEventListener('message', function (event) {
		if (event.source !== frame.contentWindow || !event.data) return;
		switch (event.data.type) {
			case 'seesaw:ready': report(); break;
			case 'seesaw:expand': set(true); break;
			case 'seesaw:collapse': set(false); break;
		}
	});

	frame.addEventListener('load', report);
	backdrop.addEventListener('click', function () { set(false); });
	document.addEventListener('keydown', function (event) {
		if (expanded && event.key === 'Escape') set(false);
	});

	report();
})();
