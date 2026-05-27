const path = require('path')

module.exports = {
  title: 'HQ Map',
  description: '基于 Vue 2 和 MapTalks 的地图组件库',
  base: '/hq-map/',
  port: 8080,
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]
  ],
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '../../src'),
        'hq-map': path.resolve(__dirname, '../../src/index.js')
      }
    }
  },
  plugins: [
    '@vuepress/back-to-top',
    '@vuepress/medium-zoom'
  ],
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '组件', link: '/component/' },
      { text: 'GitHub', link: 'https://github.com/your-username/hq-map' }
    ],
    sidebar: {
      '/component/': [
        {
          title: '开始',
          collapsable: false,
          children: [
            '/component/',
          ],
        },
        {
          title: '基础组件',
          collapsable: false,
          children: [
            '/component/base/map',
          ],
        },
        {
          title: '图层',
          collapsable: false,
          children: [
            '/component/layers/tile-layer',
            '/component/layers/vector-layer',
          ],
        },
        {
          title: '几何图形',
          collapsable: false,
          children: [
            '/component/geometries/marker',
            '/component/geometries/line-string',
            '/component/geometries/polygon',
          ],
        },
        {
          title: '控件',
          collapsable: false,
          children: [
            '/component/controls/zoom',
            '/component/controls/scale',
          ],
        },
      ],
    },
  },
}
