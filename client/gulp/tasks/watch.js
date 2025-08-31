import gulp from 'gulp';
import { jsLint } from './js';
import { stylesReload } from './style';

function watch() {
    gulp.watch('source/**/*.scss', gulp.series(stylesReload));
    gulp.watch('source/**/*.{ts,tsx,js,jsx}', gulp.parallel(jsLint));
}

export { watch };
