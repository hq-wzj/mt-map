/*
 * @Author: wangzhijian
 * @Date: 2026-05-27 13:02:05
 * @LastEditors: wangzhijian
 * @LastEditTime: 2026-05-27 14:56:27
 * @Description: 请填写简介
 */
const path = require('path')
const routes = require('../routes')
const VueExamplePlugin = require('vuepress-plugin-vue-example')

module.exports = {
  title: 'MT Map',
  description: '基于 Vue 2 和 MapTalks 的地图组件库',
  base: '/',
  host: '0.0.0.0',
  port: 8082,
  head: [['link', { rel: 'icon', href: '/favicon.ico' }]],
  locales: {
    '/': {
      lang: 'zh-CN',
      title: 'MT Map',
      description: '基于 Vue 2 和 MapTalks 的地图组件库',
    },
  },
  themeConfig: {
    locales: {
      '/': {
        selectText: '语言',
        label: '简体中文',
        ariaLabel: '简体中文',
        nav: routes.nav,
        sidebar: routes.sidebar,
        lastUpdated: '最后更新时间：',
      },
    },
    logo: '/logo.png',
    repo: 'https://github.com/your-username/mt-map',
    repoLabel: 'GitHub',
    smoothScroll: false,
  },
  plugins: [
    '@vuepress/plugin-back-to-top',
    [
      '@vuepress/plugin-medium-zoom',
      {
        selector: 'img.zoom',
        options: {
          margin: 16,
        },
      },
    ],
    VueExamplePlugin({
      componentsPath: '/docs/examples/',
    }),
  ],
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '../../src'),
      },
    },
    module: {
      rules: [
        {
          test: /\.svg$/,
          use: ['file-loader'],
        },
      ],
    },
  },
}
