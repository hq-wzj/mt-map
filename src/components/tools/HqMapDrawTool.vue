<template>
  <div></div>
</template>

<script>
import { DrawTool } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import toolMixins from '../../mixins/tool'
import drawToolMixins from '../../mixins/drawTool'
import { bindEvent, omit, watchProps } from '../../utils'

export default {
  name: 'HqMapDrawTool',

  mixins: [mapMixins, optionsMixins, toolMixins, drawToolMixins],

  props: {},

  data() {
    return {}
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this.tool = new DrawTool(
        omit(
          this.mergeOptions,
          this.mergeOptions.symbol ? ['enable'] : ['enable', 'symbol']
        )
      )

      bindEvent(this.tool, this, [...this._omitEvent])
      watchProps(this, this.tool, [])

      this._bindToolEvent()

      this._addToolToMap(this.tool)
      this.tool.addTo(this.map)

      this.setEnable(this.mergeOptions.enable)
    },
  },
}
</script>
