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
  name: 'MtMapLayerSwitcher',

  mixins: [mapMixins, optionsMixins, controlMixins],

  props: {
    position: {
      type: [String, Object],
      default: 'top-right',
    },
    baseTitle: {
      type: String,
      default: 'Base Layers',
    },
    overlayTitle: {
      type: String,
      default: 'Layers',
    },
    excludeLayers: {
      type: Array,
      default: () => [],
    },
    containerClass: {
      type: [String, Object],
      default: 'maptalks-layer-switcher',
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this._control = new mapC.LayerSwitcher(mergeProps(this))

      bindEvent(this._control, this, [])
      watchProps(this, this._control, [])

      this._control.addTo(this.map)

      this.setVisible(this.visible)
    },
  },
}
</script>
