<template>
  <div></div>
</template>

<script>
import { AreaTool } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import toolMixins from '../../mixins/tool'
import drawToolMixins from '../../mixins/drawTool'
import measureMixins from '../../mixins/measure'
import { bindEvent, mergeProps, watchProps } from '../../utils'

export default {
  name: 'HqMapAreaTool',

  mixins: [mapMixins, optionsMixins, toolMixins, drawToolMixins, measureMixins],

  props: {
    mode: {
      type: String,
      default: 'Polygon',
    },
    symbol: {
      type: Object,
      default: () => ({
        lineColor: '#000000',
        lineWidth: 2,
        lineOpacity: 1,
        lineDasharray: '',
        polygonFill: '#ffffff',
        polygonOpacity: 0.5,
      }),
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this.tool = new AreaTool(mergeProps(this))

      bindEvent(this.tool, this, [...this._omitEvent])
      watchProps(this, this.tool, [])

      this._bindToolEvent()

      this._addToolToMap(this.tool)
      this.tool.addTo(this.map)

      this.setEnable(this.enable)
    },
  },
}
</script>
