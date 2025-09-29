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
  // カスタムビルドファイルのみ削除
  clean: {
    css: [
      'assets/css/main.css',
      'assets/css/style.css',
      '!assets/css/libs',
      '!assets/css/libs/**/*',
      '!assets/css/vendor',
      '!assets/css/vendor/**/*',
      '!assets/css/bootstrap*.css',
      '!assets/css/normalize*.css',
      '!assets/css/reset*.css',
      '!assets/css/foundation*.css'
    ],
    js: [
      'assets/js/main.js',
      'assets/js/app.js',
      '!assets/js/libs',
      '!assets/js/libs/**/*',
      '!assets/js/vendor',
      '!assets/js/vendor/**/*'
    ],
    maps: 'assets/**/*.map'
  }
};

const sassCompiler = gulpSass(sass);

// より安全なクリーン関数
function cleanCSS() {
  return deleteAsync(paths.clean.css);
}

function cleanJS() {
  return deleteAsync(paths.clean.js);
}

function cleanAll() {
  // 配列を結合して1つの配列にする
  const allPatterns = [
    ...paths.clean.css,
    ...paths.clean.js,
    paths.clean.maps
  ];
  return deleteAsync(allPatterns);
}

// ライブラリコピー関数（実際にインストールされているもののみコピー）
function copyLibs(done) {
  // JSライブラリを個別にコピー（エラーハンドリング付き）
  
  // jQuery
  gulp.src('node_modules/jquery/dist/jquery.min.js', { allowEmpty: true })
    .pipe(gulp.dest('assets/js/libs'));
  
  // GSAP
  gulp.src('node_modules/gsap/dist/gsap.min.js', { allowEmpty: true })
    .pipe(gulp.dest('assets/js/libs'));
  
  // Anime.js (正しいパス)
  gulp.src('node_modules/animejs/lib/anime.js', { allowEmpty: true })
    .pipe(rename('anime.min.js'))
    .pipe(gulp.dest('assets/js/libs'));

  // CSSライブラリを個別にコピー
  
  // Normalize.css
  gulp.src('node_modules/normalize.css/normalize.css', { allowEmpty: true })
    .pipe(gulp.dest('assets/css/libs'));
  
  // Animate.css
  gulp.src('node_modules/animate.css/animate.min.css', { allowEmpty: true })
    .pipe(gulp.dest('assets/css/libs'));
  
  // Bootstrap (インストールされている場合)
  gulp.src('node_modules/bootstrap/dist/css/bootstrap.min.css', { allowEmpty: true })
    .pipe(gulp.dest('assets/css/libs'));

  done();
}

function styles() {
  return gulp.src(paths.styles.src)
    .pipe(sassCompiler({ 
      outputStyle: "expanded"
    }).on('error', sassCompiler.logError))
    .pipe(postcss([
      autoprefixer({
        cascade: false
      })
    ]))
    .pipe(rename('main.css'))
    .pipe(gulp.dest(paths.styles.dest));
}

function scripts() {
  return gulp.src(paths.scripts.src)
    .pipe(uglify().on('error', function(e) {
      console.log(e);
      this.emit('end');
    }))
    .pipe(rename('main.js'))
    .pipe(gulp.dest(paths.scripts.dest));
}

function watchFiles() {
  gulp.watch(paths.styles.src, gulp.series(cleanCSS, styles));
  gulp.watch(paths.scripts.src, gulp.series(cleanJS, scripts));
}

function watch() {
  watchFiles();
  return new Promise(resolve => { });
}

// タスクの組み合わせ
const buildCSS = gulp.series(cleanCSS, styles);
const buildJS = gulp.series(cleanJS, scripts);
const build = gulp.parallel(buildCSS, buildJS);
const setup = gulp.series(copyLibs, build);

export { 
  cleanCSS, 
  cleanJS, 
  cleanAll, 
  copyLibs, 
  styles, 
  scripts, 
  watch, 
  build,
  setup
};
export default build;