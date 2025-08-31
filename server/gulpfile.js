const requireDevDependency = (moduleName) => {
  return process.env.NODE_ENV !== "production" ? require(moduleName) : null;
};

//region Dependencies

const gulp = require("gulp");
const gutil = require("gulp-util");
const webpack = require("webpack");
const tslint = require("gulp-tslint");
const eslint = require("gulp-eslint");
const path = require("path");
const del = require("del");
const fs = require("fs");
/**
 * Dev dependencies
 */
const FriendlyErrorsWebpackPlugin = require("friendly-errors-webpack-plugin");
// const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

//endregion

const babelLoaderOptions = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, ".babelrc"))
);

var webpackSettings = () => {
  const plugins = [
    new webpack.optimize.OccurrenceOrderPlugin(),
    new webpack.NoEmitOnErrorsPlugin(),
    new webpack.ContextReplacementPlugin(/moment[/\\]locale$/, /ru/),
    // new BundleAnalyzerPlugin()
  ];
  const entry = ["@babel/polyfill", "./src/server.ts"];
  plugins.push(new FriendlyErrorsWebpackPlugin());
  return {
    entry: entry,
    mode: "production",
    devtool: "source-map",
    optimization: {
      minimize: true,
    },
    module: {
      rules: [
        {
          test: /\.(ts|tsx)$/,
          exclude: /node_modules/,
          use: {
            loader: "ts-loader",
            options: {
              transpileOnly: true,
              experimentalWatchApi: true,
            },
          },
        },
        {
          test: /\.(js|jsx)$/,
          exclude: [/node_modules(?!\/crypto-hash)/],
          use: {
            loader: "babel-loader",
            options: babelLoaderOptions,
          },
        },
      ],
    },
    resolve: {
      extensions: ["*", ".js", ".ts"],
      alias: {
        source: path.resolve(__dirname, "src/"),
      },
    },
    node: {
      dns: "empty",
      fs: "empty",
      module: "empty",
      tls: "empty",
      net: "empty",
    },
    target: "node",
    plugins: plugins,
    output: {
      filename: "server.js",
      path: path.resolve(__dirname, "./dist"),
      pathinfo: false,
    },
  };
};

const webPackBuild = (callback = null) => {
  webpack(webpackSettings(), (error, stats) => {
    if (error) {
      throw new gutil.PluginError("webpack", error);
    }
    if (stats) {
      console.log("Build completed in", stats.endTime - stats.startTime, "ms");
    }
    if (callback) {
      callback();
    }
  });
};

/** GULP TASKS */

gulp.task("objects", function () {
  return gulp.src("./src/objects/**/*").pipe(gulp.dest("./objects"));
});

// gulp.task('municipaAreaContacts', function () {
//     return gulp.src('./src/municipaAreaContacts/**/*')
//         .pipe(gulp.dest('./municipaAreaContacts'));
// });

gulp.task("data", function () {
  return gulp.src("./src/data/**/*").pipe(gulp.dest("./data"));
});

gulp.task("ts-lint", () => {
  return gulp
    .src(["./src/**/*.ts", "!./src/**/*.spec.ts"])
    .pipe(
      tslint({
        program: require("tslint").Linter.createProgram("./tsconfig.json"),
      })
    )
    .pipe(
      tslint.report({
        summarizeFailureOutput: true,
      })
    );
});

gulp.task("lint", () => {
  return gulp.src(["./src/**/*.js"]).pipe(eslint()).pipe(eslint.format());
});

// gulp.task('js:serve', gulp.series(gulp.parallel('ts-lint', 'lint'), callback => {
//     webPackBuild(callback);
// }));

// gulp.task('js', gulp.series(gulp.parallel('ts-lint', 'lint'), callback => {
//     webPackBuild(callback);
// }));

gulp.task("js:serve", (callback) => {
  webPackBuild(callback);
});

gulp.task("js", (callback) => {
  webPackBuild(callback);
});

gulp.task("watch", () => {
  gulp.watch("src/**/*.{ts,js}", gulp.parallel("js"));
});

gulp.task("build", gulp.parallel("objects", "data", "js"), (callback) =>
  callback()
);

gulp.task(
  "serve",
  gulp.series(
    "build",
    gulp.parallel("watch", (callback) => callback())
  )
);

gulp.task("default", gulp.series("serve"));
