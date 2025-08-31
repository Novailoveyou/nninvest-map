import gulp from 'gulp';
import { generateAppConfig } from '../utils/appConfig';
import { assetsFiles } from './assetsFiles';
import { clean } from './clean';
import { indexHtml } from './index';
import { extStyleServe, sassServe } from './style';
import { jsLint } from './js';

function buildServe() {
    return gulp.series(
        clean,
        gulp.parallel(indexHtml, assetsFiles, extStyleServe, sassServe),
        (callback) => generateAppConfig(callback),
    );
}

export { buildServe };
