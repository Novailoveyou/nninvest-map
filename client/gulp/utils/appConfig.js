import gulp from 'gulp';
import insert from 'gulp-insert';
import lodash from 'lodash';

const templateConfig = {
    WS_INVEST_MAP_GLOBAL_IP: {
        value: 'WS_INVEST_MAP_GLOBAL_IP',
        default: 'null',
    },
    WS_INVEST_MAP_TEMPLATE_FOLDER: {
        value: 'WS_INVEST_MAP_TEMPLATE_FOLDER',
        default: '"khv"',
        khv: '"khv"',
        nn: '"nn"',
    },
    DEFAULT_MAP_VIEW_CORNER: {
        value: 'DEFAULT_MAP_VIEW_CORNER',
        default: '[{ lat: 62.734600877063585, lng: 130.29785156250003 }, { lat: 46.55886030311719, lng: 146.95312500000003 }]',
        khv: '[{ lat: 62.734600877063585, lng: 130.29785156250003 }, { lat: 46.55886030311719, lng: 146.95312500000003 }]',
        nn: '[{ lat: 54.300849, lng: 40.1714154 }, { lat: 58.186047, lng: 48.482300 }]',
    },
};

const getTemplateConfig = function (variable, clientView) {
    let variableConfig = templateConfig[variable];
    if (!variableConfig) {
        return null;
    }
    let config = variableConfig[clientView];
    return config !== undefined ? config : variableConfig.default;
};

const generateAppConfig = (callback = null) => {
    var argv = process.argv.slice(3);

    var index = -1;
    if (argv && argv.length) {
        index = lodash.findIndex(argv, el => el.indexOf('--ip') > -1);
    }

    var ip = null;
    if (index > -1) {
        ip = argv[index].split('=')[1];
    }

    var indexClient = -1;
    if (argv && argv.length) {
        indexClient = lodash.findIndex(argv, el => el.indexOf('--client') > -1);
    }

    var client = 'nn';
    if (indexClient > -1) {
        client = argv[indexClient].split('=')[1];
    }

    var result = gulp.src([
        './dist/assets/js/config.js',
    ]);

    if (ip) {
        result = result.pipe(insert.append(`var WS_INVEST_MAP_GLOBAL_IP = '${ip}';`));
    } else {
        result = result.pipe(insert.append(`var WS_INVEST_MAP_GLOBAL_IP = ${getTemplateConfig(templateConfig.WS_INVEST_MAP_GLOBAL_IP.value, client)};`));
    }

    result = result.pipe(insert.append(`let WS_INVEST_MAP_TEMPLATE_FOLDER = ${getTemplateConfig(templateConfig.WS_INVEST_MAP_TEMPLATE_FOLDER.value, client)};`));

    result = result.pipe(insert.append(`let DEFAULT_MAP_VIEW_CORNER = ${getTemplateConfig(templateConfig.DEFAULT_MAP_VIEW_CORNER.value, client)};`));

    result.pipe(gulp.dest('./dist/assets/js'));

    if (callback) {
        return callback();
    }
};

export { generateAppConfig };
