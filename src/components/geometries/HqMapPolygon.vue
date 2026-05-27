<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { Polygon } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import geometryMixins from '../../mixins/geometry'
import pathMixins from '../../mixins/path'
import { bindEvent, mergeProps, watchProps, omit } from '../../utils'

export default {
  name: 'HqMapPolygon',

  mixins: [mapMixins, optionsMixins, geometryMixins, pathMixins],

  props: {
    coordinates: {
      type: Array,
      required: true,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (!Array.isArray(this.coordinates) || this.coordinates.length === 0)
        throw new Error('polygon coordinates can not be empty')

      if (this.id && this.layer.getGeometryById(this.id)) {
        this.geometry = this.layer.getGeometryById(this.id)
        return
      }

      this.geometry = new Polygon(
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
