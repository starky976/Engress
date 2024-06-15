import gulp from 'gulp';
import gulpSass from 'gulp-sass';
import rename from 'gulp-rename';
import postcss from 'gulp-postcss';
import autoprefixer from 'autoprefixer';
import uglify from 'gulp-uglify';
import { deleteAsync } from 'del';
import * as sass from 'sass';

// パスをまとめて定義
const paths = {
  styles: {
    src: 'src/scss/**/*.scss',
    dest: 'assets/css'
  },
  scripts: {
    src: 'src/js/**/*.js',
    dest: 'assets/js'
  },
  clean: 'assets'
};

const sassCompiler = gulpSass(sass);

function clean() {
  return deleteAsync([paths.clean]);
}

function styles() {
  return gulp.src(paths.styles.src)
    .pipe(sassCompiler({ outputStyle: "expanded" }))
    .pipe(postcss([
      autoprefixer({
        cascade: false
      })
    ]))
    .pipe(gulp.dest(paths.styles.dest));
}

function scripts() {
  return gulp.src(paths.scripts.src)
    .pipe(uglify())
    .pipe(gulp.dest(paths.scripts.dest));
}

function watchFiles() {
  gulp.watch(paths.styles.src, styles);
  gulp.watch(paths.scripts.src, scripts);
}

function watch() {
  watchFiles();
  return new Promise(resolve => { });
}

const build = gulp.series(clean, gulp.parallel(styles, scripts));

export { clean, styles, scripts, watch, build };
export default build;