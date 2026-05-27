<template>
  <div></div>
</template>

<script>
import { control as mapC } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import controlMixins from '../../mixins/control'
import { bindEvent, mergeProps, watchProps } from '../../utils'

export default {
  name: 'MtMapZoom',

  mixins: [mapMixins, optionsMixins, controlMixins],

  props: {
    position: {
      type: [String, Object],
      default: 'top-left',
    },
    zoomLevel: {
      type: Boolean,
      default: false,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this._control = new mapC.Zoom(mergeProps(this))

      bindEvent(this._control, this, [])
      watchProps(this, this._control, [])

      this._control.addTo(this.map)

      this.setVisible(this.visible)
    },
  },
}
</script>
