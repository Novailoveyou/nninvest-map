import gulp from 'gulp';
import eslint from 'gulp-eslint';
import prettier from 'gulp-prettier';
// import stylelint from 'gulp-stylelint';

import config from './gulp/config';
import { indexHtml } from './gulp/tasks';
import { assetsFiles } from './gulp/tasks/assetsFiles';
import { buildServe } from './gulp/tasks/build';
import { clean } from './gulp/tasks/clean';
import { js } from './gulp/tasks/js';
import { extStyle, sass } from './gulp/tasks/style';
import { watch } from './gulp/tasks/watch';
import { generateAppConfig } from './gulp/utils/appConfig';
import { browserSyncInit } from './gulp/utils/browserSync';

gulp.task(
    'serve',
    gulp.series(
        buildServe(),
        gulp.parallel(watch, (callback) => {
            browserSyncInit(`${config.APPLICATION_DIST_PATH}/`, false, callback);
        }),
    ),
);

gulp.task(
    'serve:remote',
    gulp.series(
        buildServe(),
        gulp.parallel(watch, (callback) => {
            browserSyncInit(`${config.APPLICATION_DIST_PATH}/`, true, callback);
        }),
    ),
);

gulp.task(
    'build',
    gulp.series(clean, gulp.parallel(indexHtml, assetsFiles, extStyle, sass), js(), (callback) =>
        generateAppConfig(callback),
    ),
);

gulp.task('eslint', () =>
    gulp
        .src(['source/**/*.{js,jsx,ts,tsx}'])
        .pipe(eslint())
        .pipe(eslint.format())
        .pipe(eslint.failAfterError())
);

gulp.task('prettier', () =>
    gulp.src(['source/**/*.{js,jsx,ts,tsx}']).pipe(prettier({})).pipe(gulp.dest('source')),
);

// gulp.task("stylelint", () =>
//     gulp.src(["source/**/*.{css,scss,sass}"]).pipe(
//         stylelint({
//             fix: true,
//             reporters: [{ formatter: "string", console: true }],
//         }),
//     ),
// );

gulp.task(
    'lint',
    gulp.series(
        'prettier',
        'eslint',
        // "stylelint",
    ),
);

gulp.task('default', gulp.series('serve:remote'));
