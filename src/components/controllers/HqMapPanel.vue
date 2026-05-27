<template>
  <div class="hq-map-control-panel">
    <slot></slot>
  </div>
</template>

<script>
import { control as mapC } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import controlMixins from '../../mixins/control'
import { bindEvent, mergeProps, watchProps } from '../../utils'

export default {
  name: 'HqMapPanel',

  mixins: [mapMixins, optionsMixins, controlMixins],

  props: {
    content: {
      type: [String, Object],
      default: '',
    },
    position: {
      type: [String, Object],
      default: 'top-right',
    },
    custom: {
      type: Boolean,
      default: false,
    },
    closeButton: {
      type: Boolean,
      default: true,
    },
    draggable: {
      type: Boolean,
      default: true,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this._control = new mapC.Panel(mergeProps(this))

      if (this.$slots.default) {
        this._control.setContent(this.$el)
      }

      bindEvent(this._control, this, [])
      watchProps(this, this._control, [])

      this._control.addTo(this.map)

      this.setVisible(this.visible)
    },
  },
}
</script>
