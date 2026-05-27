import 'element-ui/lib/theme-chalk/index.css'
import ElementUI from 'element-ui'
import * as maptalks from 'maptalks'

// 引入地图样式
import '../../src/styles/map.less'

import MtMap from '../../src/index.js'

export default ({ Vue, options, router, siteData, isServer }) => {
  Vue.prototype.$maptalks = maptalks
  Vue.use(ElementUI)
  Vue.use(MtMap)
}
