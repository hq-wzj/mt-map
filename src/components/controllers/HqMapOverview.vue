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
  name: 'HqMapOverview',

  mixins: [mapMixins, optionsMixins, controlMixins],

  props: {
    position: {
      type: [String, Object],
      default: () => ({
        right: 1,
        bottom: 1,
      }),
    },
    size: {
      type: Array,
      default: () => [300, 200],
    },
    maximize: {
      type: Boolean,
      default: true,
    },
    level: {
      type: Number,
      default: 4,
    },
    symbol: {
      type: Object,
      default: () => ({
        lineWidth: 3,
        lineColor: '#1bbc9b',
        polygonFill: '#1bbc9b',
        polygonOpacity: 0.4,
      }),
    },
    containerClass: {
      type: [String, Object],
      default: 'maptalks-overview',
    },
    buttonClass: {
      type: [String, Object],
      default: 'maptalks-overview-button',
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this._control = new mapC.Overview(mergeProps(this))

      bindEvent(this._control, this, [])
      watchProps(this, this._control, [])

      this._control.addTo(this.map)

      this.setVisible(this.visible)
    },
  },
}
</script>
