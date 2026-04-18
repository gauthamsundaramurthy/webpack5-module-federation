const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
    mode: 'development',
    entry: './src/index.js',
    devServer: {
        port: 3001,
        historyApiFallback: true,
    },
    output: {
        publicPath: "http://localhost:3001/",
        path: path.resolve(__dirname, 'dist'),
        clean: true,
    },
    resolve: {
        extensions: ['.js', '.jsx'],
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
        ]
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'remoteApplication',
            filename: 'remoteEntry1.js',
            exposes: {
                './Button': './src/components/Button',
                './Input': './src/components/Input',
                './ProductsRoute': './src/routes/ProductsRoute'
            },
            remotes: {
                hostApp: "hostApp@http://localhost:3000/remoteEntry.js",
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
    ],
}