<template>
  <div class="hq-map-ui-menu">
    <slot></slot>
  </div>
</template>

<script>
import { Coordinate, ui } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import uiComponentMixins from '../../mixins/uiComponent'
import { bindEvent, mergeProps, watchProps } from '../../utils'

export default {
  name: 'HqMapMenu',

  mixins: [mapMixins, optionsMixins, uiComponentMixins],

  props: {
    items: {
      type: [Array, String, Object],
      default: null,
    },
    custom: {
      type: Boolean,
      default: false,
    },
    width: {
      type: Number,
      default: 160,
    },
    maxHeight: {
      type: Number,
      default: 0,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      let options = mergeProps(this)

      if (this.$slots.default) {
        options.items = this.$el
      }

      if (this.$parent.geometry) {
        this.$parent.geometry.setMenu(options)._bindMenu()
        this.uiComponent = this.$parent.geometry.getMenu()
      } else {
        this.map.setMenu(options)._bindMenu()
        this.uiComponent = this.map.getMenu()
      }

      bindEvent(this.uiComponent, this, [...this._uiComponentOmitEvents])
      watchProps(this, this.uiComponent, [])

      this.setVisible(this.mergeOptions.visible)
    },
  },
}
</script>
