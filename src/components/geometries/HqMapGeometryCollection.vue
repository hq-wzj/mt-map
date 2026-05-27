<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { GeometryCollection } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import geometryMixins from '../../mixins/geometry'
import { bindEvent, mergeProps, watchProps, omit } from '../../utils'

export default {
  name: 'HqMapGeometryCollection',

  mixins: [mapMixins, optionsMixins, geometryMixins],

  props: {
    geometries: {
      type: Array,
      default: () => [],
      custom: true,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (this.id && this.layer.getGeometryById(this.id)) {
        this.geometry = this.layer.getGeometryById(this.id)
        return
      }

      this.geometry = new GeometryCollection(
        this.geometries,
        omit(mergeProps(this), ['geometries'])
      )

      bindEvent(this.geometry, this, ['ready'])
      watchProps(this, this.geometry, [])

      this.geometry.addTo(this.layer)

      this.ready = true
      this.$nextTick(() => {
        this.$emit('ready', this.geometry, this.layer, this.map)
      })
    },

    setGeometries(geometries) {
      if (!geometries) return
      if (!Array.isArray(geometries)) {
        geometries = [geometries]
      }

      geometries.forEach((geometry) => {
        bindEvent(geometry, this, ['ready'])
      })

      this.geometry.setGeometries(geometries)
    },
  },
}
</script>
