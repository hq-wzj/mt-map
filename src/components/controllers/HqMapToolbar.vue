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
  name: 'HqMapToolbar',

  mixins: [mapMixins, optionsMixins, controlMixins],

  props: {
    items: {
      type: Array,
      default: () => [],
      required: true,
    },
    position: {
      type: [String, Object],
      default: 'top-left',
    },
    height: {
      type: Number,
      default: 28,
    },
    vertical: {
      type: Boolean,
      default: false,
    },
    reverseMenu: {
      type: Boolean,
      default: false,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this._control = new mapC.Toolbar(mergeProps(this))

      bindEvent(this._control, this, [])
      watchProps(this, this._control, [])

      this._control.addTo(this.map)

      this.setVisible(this.visible)
    },
  },
}
</script>
