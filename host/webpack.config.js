const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = {
    mode: "development",
    entry: "./src/index.js",
    devServer: {
        port: 3000,
        hot: true,
        historyApiFallback: true,
        devMiddleware: {
            writeToDisk: true,
        },
    },
    output: {
        publicPath: "http://localhost:3000/",
        path: path.resolve(__dirname, "dist"),
        filename: "[name].[contenthash].js",
        clean: true, // cleans the build folder before each build
    },
    resolve: {
        extensions: [".js", ".jsx"],
    },
    module: {
        rules: [
            {
                test: /\.jsx?$/,
                type: "javascript/auto",
                include: path.resolve(__dirname, "src"),
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: [
                            [ "@babel/preset-env", { modules: false } ],
                            [ "@babel/preset-react", { runtime: "automatic" }]
                        ],
                    }
                }
            },
            // ✅ Rule 1 — Inline CSS
            {
                test: /inline\.css$/,
                use: ["style-loader", "css-loader"]
            },
            // ✅ Rule 2 — Extract CSS
            {
                test: /extract\.css$/,
                use: [MiniCssExtractPlugin.loader, "css-loader"]
            },
            {
                test: /\.(png|jpg|jpeg|gif|svg|webp)$/i,
                oneOf: [
                    {
                        resourceQuery: /inline/,  // ?inline
                        type: "asset/inline",
                    },
                    {
                        type: "asset/resource",
                        generator: {
                            filename: "images/[name].[hash][ext]"
                        }
                    }
                ],
            },
            
        ]
    },
    optimization: {
        minimizer: [
            `...`, // keeps default Terser
            new CssMinimizerPlugin() // this only works in production mode.
        ]
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'hostApp',
            filename: 'remoteEntry.js',
            exposes: {
                "./store": "./src/store", // expose redux store + actions
            },
            remotes: {
                remoteApp: 'remoteApplication@http://localhost:3001/remoteEntry1.js'
            },
            shared: {
                react: {
                    singleton: true,
                    requiredVersion: false,
                },
                'react-dom': {
                    singleton: true,
                    requiredVersion: false
                },
                '@reduxjs/toolkit': { 
                    singleton: true,
                    requiredVersion: false
                },
                'react-router-dom': {
                    singleton: true,
                    requiredVersion: false
                },
            },
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html',
        }),
        new MiniCssExtractPlugin({
            filename: "[name].css"
        }),
    ],
}