<template>
  <div class="hq-map-ui-infowindow">
    <slot></slot>
  </div>
</template>

<script>
import { ui } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import uiComponentMixins from '../../mixins/uiComponent'
import { bindEvent, mergeProps, watchProps } from '../../utils'

export default {
  name: 'HqMapInfoWindow',

  mixins: [mapMixins, optionsMixins, uiComponentMixins],

  props: {
    title: {
      type: String,
      default: null,
    },
    content: {
      type: [String, Object],
      default: null,
    },
    custom: {
      type: Boolean,
      default: false,
    },
    enableTemplate: {
      type: Boolean,
      default: false,
    },
    autoPan: {
      type: Boolean,
      default: true,
    },
    autoCloseOn: {
      type: String,
      default: null,
    },
    autoOpenOn: {
      type: String,
      default: 'click',
    },
    width: {
      type: [String, Number],
      default: 'auto',
    },
    minHeight: {
      type: Number,
      default: 120,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this.uiComponent = new ui.InfoWindow(this.mergeOptions)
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
