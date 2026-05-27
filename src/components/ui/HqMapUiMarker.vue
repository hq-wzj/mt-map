<template>
  <div class="hq-map-ui-uimarker">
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
  name: 'HqMapUiMarker',

  mixins: [mapMixins, optionsMixins, uiComponentMixins],

  props: {
    content: {
      type: [String, Object],
      default: null,
    },
    containerClass: {
      type: String,
      default: null,
    },
    draggable: {
      type: Boolean,
      default: false,
    },
    altitude: {
      type: Number,
      default: 0,
    },
    minZoom: {
      type: Number,
      default: 0,
    },
    maxZoom: {
      type: Number,
      default: null,
    },
    horizontalAlignment: {
      type: String,
      default: 'middle',
    },
    verticalAlignment: {
      type: String,
      default: 'middle',
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this.uiComponent = new ui.UIMarker(
        this.mergeOptions.coordinates,
        omit(this.mergeOptions, ['coordinates'])
      )
      this._setSlotToContent()

      bindEvent(this.uiComponent, this, [...this._uiComponentOmitEvents])
      watchProps(this, this.uiComponent, [])

      this._handleVisibleEvent()

      this._addTo()

      this.setVisible(this.mergeOptions.visible)
    },
  },
}
</script>
