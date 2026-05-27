<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { LineString } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import geometryMixins from '../../mixins/geometry'
import pathMixins from '../../mixins/path'
import { bindEvent, mergeProps, watchProps, omit } from '../../utils'

export default {
  name: 'MtMapLineString',

  mixins: [mapMixins, optionsMixins, geometryMixins, pathMixins],

  props: {
    coordinates: {
      type: Array,
      required: true,
    },
    arrowStyle: {
      type: [String, Array],
      default: null,
    },
    arrowPlacement: {
      type: String,
      default: 'vertex-last',
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (!Array.isArray(this.coordinates) || this.coordinates.length === 0)
        throw new Error('linestring coordinates can not be empty')

      if (this.id && this.layer.getGeometryById(this.id)) {
        this.geometry = this.layer.getGeometryById(this.id)
        return
      }

      this.geometry = new LineString(
        this.coordinates,
        omit(mergeProps(this), ['coordinates'])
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
