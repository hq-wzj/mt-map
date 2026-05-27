<template>
  <div class="mt-map-ui-tooltip">
    <slot></slot>
  </div>
</template>

<script>
import { ui } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import uiComponentMixins from '../../mixins/uiComponent'
import { bindEvent, mergeProps, watchProps, omit } from '../../utils'

export default {
  name: 'MtMapTooltip',

  mixins: [mapMixins, optionsMixins, uiComponentMixins],

  props: {
    content: {
      type: String,
      default: null,
    },
    visible: {
      type: Boolean,
      default: false,
      custom: true,
    },
    width: {
      type: Number,
      default: 0,
    },
    height: {
      type: Number,
      default: 0,
    },
    animation: {
      type: String,
      default: 'fade',
    },
    cssName: {
      type: String,
      default: 'maptalks-tooltip',
    },
    showTimeout: {
      type: Number,
      default: 400,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this.uiComponent = new ui.ToolTip(
        this.$slots.default ? (dom) => dom.appendChild(this.$el) : this.content,
        omit(this.mergeOptions, 'content')
      )

      bindEvent(this.uiComponent, this, [...this._uiComponentOmitEvents])
      watchProps(this, this.uiComponent, [])

      this._addTo()

      this.setVisible(this.mergeOptions.visible)
    },
  },
}
</script>
