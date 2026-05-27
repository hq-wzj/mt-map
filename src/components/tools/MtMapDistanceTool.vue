<template>
  <div></div>
</template>

<script>
import { DistanceTool } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import toolMixins from '../../mixins/tool'
import drawToolMixins from '../../mixins/drawTool'
import measureMixins from '../../mixins/measure'
import { bindEvent, mergeProps, watchProps } from '../../utils'

export default {
  name: 'MtMapDistanceTool',

  mixins: [mapMixins, optionsMixins, toolMixins, drawToolMixins, measureMixins],

  props: {
    mode: {
      type: String,
      default: 'LineString',
    },
    symbol: {
      type: Object,
      default: () => ({
        lineColor: '#000',
        lineWidth: 3,
        lineOpacity: 1,
      }),
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this.tool = new DistanceTool(mergeProps(this))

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
