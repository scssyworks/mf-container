import HtmlWebpackPlugin from "html-webpack-plugin";
import webpack from 'webpack';

const { ModuleFederationPlugin } = webpack.container;

export default {
    mode: 'development',
    entry: './src/index.js',
    output: {
        filename: 'bundle.js'
    },
    devServer: {
        port: 4200
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'container',
            remotes: {
                products: 'products@http://localhost:3000/remoteEntry.js',
                cart: 'cart@http://localhost:4000/remoteEntry.js'
            }
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html'
        }),
    ]
};