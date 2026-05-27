<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { Rectangle } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import geometryMixins from '../../mixins/geometry'
import pathMixins from '../../mixins/path'
import { bindEvent, mergeProps, watchProps, omit } from '../../utils'

export default {
  name: 'MtMapRectangle',

  mixins: [mapMixins, optionsMixins, geometryMixins, pathMixins],

  props: {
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
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (!this.coordinates)
        throw new Error('rectangle coordinates can not be empty')

      if (this.id && this.layer.getGeometryById(this.id)) {
        this.geometry = this.layer.getGeometryById(this.id)
        return
      }

      this.geometry = new Rectangle(
        this.coordinates,
        this.width,
        this.height,
        omit(mergeProps(this), ['coordinates', 'width', 'height'])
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
