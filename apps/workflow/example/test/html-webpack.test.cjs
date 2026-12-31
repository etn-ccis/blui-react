'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

process.env.NODE_ENV = 'production';
process.env.INLINE_RUNTIME_CHUNK = 'true';
const configFactory = require('../config/webpack.config');

for (const mode of ['development', 'production']) {
    test(`generates ${mode} HTML without the removed minifier`, async () => {
        const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'workflow-html-'));
        const loadModule = Module._load;
        Module._load = function (request, ...args) {
            if (request === 'html-minifier-terser') {
                throw new Error('The removed HTML minifier must not be loaded');
            }
            return loadModule.call(this, request, ...args);
        };
        try {
            const config = configFactory(mode);
            const htmlPlugin = config.plugins.find((plugin) => plugin instanceof HtmlWebpackPlugin);
            assert.equal(htmlPlugin.options.minify, false);

            const plugins = config.plugins.filter((plugin) =>
                [HtmlWebpackPlugin, 'InterpolateHtmlPlugin', 'InlineChunkHtmlPlugin'].some((type) =>
                    typeof type === 'string' ? plugin.constructor.name === type : plugin instanceof type
                )
            );
            const compiler = webpack({
                mode,
                entry: 'data:text/javascript,console.log("example")',
                output: { path: directory, filename: '[name].js', publicPath: '/assets/' },
                optimization: { runtimeChunk: { name: 'runtime-main' } },
                plugins,
            });
            const stats = await new Promise((resolve, reject) => {
                compiler.run((error, result) => {
                    compiler.close((closeError) => (error || closeError ? reject(error || closeError) : resolve(result)));
                });
            });
            assert.equal(stats.hasErrors(), false, stats.toString({ all: false, errors: true }));
            const html = fs.readFileSync(path.join(directory, 'index.html'), 'utf8');
            assert.doesNotMatch(html, /%PUBLIC_URL%/);
            assert.match(html, /<script[^>]+src=["']?\/assets\/main\.js/);
            if (mode === 'production') {
                assert.doesNotMatch(html, /src=["']?\/assets\/runtime-main\.js/);
                assert.match(html, /<script>/);
            }
        } finally {
            Module._load = loadModule;
            fs.rmSync(directory, { recursive: true, force: true });
        }
    });
}