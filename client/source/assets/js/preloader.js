/*global WS_INVEST_MAP_TEMPLATE_FOLDER*/

let templateFolder = WS_INVEST_MAP_TEMPLATE_FOLDER ? WS_INVEST_MAP_TEMPLATE_FOLDER : 'khv';
let preloader = document.getElementById('preloader_' + templateFolder);
preloader.style.display = 'block';
