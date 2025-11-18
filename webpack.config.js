import webpack from "webpack";
import path from "node:path";

/**
 * @type {import('webpack').Configuration}
 */
const config = {
  entry: "./index.js",
  output: {
    filename: "[name].[contenthash].js",
    path: path.resolve(import.meta.dirname, "dist"),
  },

  // Setting `devtool` to this value causes an issue.
  // devtool: "hidden-source-map-debugids",

  // Can also be reproduced with a direct plugin usage.
  plugins: [
    new webpack.SourceMapDevToolPlugin({
      filename: "[file].map",

      // Using both `debugIds: true` and `append: false` causes the issue
      debugIds: true,
      append: false,

      module: true,
      columns: true,
    }),
  ],
};

export default config;
