<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { TextBox } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import geometryMixins from '../../mixins/geometry'
import { bindEvent, mergeProps, watchProps, omit } from '../../utils'

export default {
  name: 'HqMapTextBox',

  mixins: [mapMixins, optionsMixins, geometryMixins],

  props: {
    content: {
      type: String,
      default: null,
    },
    coordinates: {
      type: [Array, Object],
      required: true,
    },
    width: {
      type: Number,
      required: true,
    },
    height: {
      type: Number,
      required: true,
    },
    textStyle: {
      type: Object,
      default: null,
    },
    boxSymbol: {
      type: Object,
      default: null,
    },
    hitTestForEvent: {
      type: Boolean,
      default: false,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (!this.coordinates)
        throw new Error('textbox coordinates can not be empty')
      if (this.width === null || this.width === undefined)
        throw new Error('textbox width can not be empty')
      if (this.height === null || this.height === undefined)
        throw new Error('textbox height can not be empty')

      if (this.id && this.layer.getGeometryById(this.id)) {
        this.geometry = this.layer.getGeometryById(this.id)
        return
      }

      this.geometry = new TextBox(
        this.content,
        this.coordinates,
        this.width,
        this.height,
        omit(mergeProps(this), ['content', 'coordinates', 'width', 'height'])
      )

      bindEvent(this.geometry, this, ['ready'])
      watchProps(this, this.geometry, [])

      this.geometry.addTo(this.layer)

      this.ready = true
      this.$nextTick(() => {
        this.$emit('ready', this.geometry, this.layer, this.map)
      })
    },
  },
}
</script>
