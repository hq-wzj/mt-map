const routeMap = require('./route-map')

module.exports = {
  nav: [
    { text: '主页', link: '/' },
    { text: '组件文档', link: '/component/' },
    { text: 'GitHub', link: 'https://github.com/your-username/mt-map' },
  ],
  sidebar: {
    '/': [
      {
        title: '开始',
        collapsable: false,
        children: [
          '/component/',
        ],
      },
      routeMap.sidebar,
    ],
  },
}
