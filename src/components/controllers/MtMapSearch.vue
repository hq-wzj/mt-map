<template>
  <div class="mt-map-search">
    <el-autocomplete
      ref="autocomplete"
      v-bind="$attrs"
      v-on="$listeners"
      v-model="searchValue"
      :fetch-suggestions="_fetchSuggestions"
      :value-key="mergeOptions.valueKey"
      :size="mergeOptions.size"
      :placeholder="mergeOptions.placeholder"
      :clearable="mergeOptions.clearable"
      @select="_handleSelect"
      @change="_handleChange"
    >
      <template #default="scopeData">
        <slot
          name="suggestion"
          v-bind="scopeData"
        ></slot>
      </template>

      <template #prefix>
        <slot name="prefix"></slot>
      </template>

      <template #suffix>
        <slot name="suffix">
          <i
            v-if="!searchValue"
            class="el-icon-search el-input__icon"
          ></i>
        </slot>
      </template>

      <template #prepend>
        <slot name="prepend"></slot>
      </template>

      <template #append>
        <slot name="append"></slot>
      </template>

      <!-- <template
        v-for="(item, key) in scopedSlots"
        #[key]="scopeData"
      >
        <slot
          :name="key"
          v-bind="scopeData || {}"
        ></slot>
      </template> -->
    </el-autocomplete>

    <mt-map-vector-layer
      id="mt-map-search-layer-markers"
      ref="layer"
      :geometries="geometries"
    ></mt-map-vector-layer>
  </div>
</template>

<script>
import CustomControl from '../../maptalks/control/custom/index'
import { Marker } from 'maptalks'
import Vue from 'vue'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import controlMixins from '../../mixins/control'
import { bindEvent, mergeProps, watchProps } from '../../utils'

export default {
  name: 'MtMapSearch',

  mixins: [mapMixins, optionsMixins, controlMixins],

  props: {
    position: {
      type: [String, Object],
      default: 'top-left',
    },
    fetchSuggestions: {
      type: Function,
      default: () => () => {},
    },
    valueKey: {
      type: String,
      default: 'name',
    },
    placeholder: {
      type: String,
      default: '搜地点',
    },
    size: {
      type: String,
      default: 'small',
    },
    clearable: {
      type: Boolean,
      default: true,
    },
    marker: {
      type: Boolean,
      default: true,
    },
    markerOptions: {
      type: Object,
      default: () => ({}),
    },
    infoWindow: {
      type: Boolean,
      default: true,
    },
    infoWindowOptions: {
      type: Object,
      default: () => ({
        autoPan: false,
        visible: true,
      }),
    },
    autoCenter: {
      type: Boolean,
      default: true,
    },
    autoCenterOptions: {
      type: Object,
      default: () => ({ duration: 500, easing: 'out' }),
    },
    autoCenterView: {
      type: Object,
      default: () => ({ zoom: 16 }),
    },
    autoCenterFrame: {
      type: Function,
      default: () => () => {},
    },
  },

  data() {
    return {
      searchValue: '',
      geometries: [],
    }
  },

  created() {
    this.map.on('click', this._mapClick, this)
  },

  destroyed() {
    this.map.off('click', this._mapClick, this)
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this._control = new CustomControl({
        position: this.mergeOptions.position,
        content: this.$el,
      })

      bindEvent(this._control, this, [])
      // watchProps(this, this._control, [])

      this._control.addTo(this.map)

      this.setVisible(this.visible)
    },

    _fetchSuggestions(queryString, cb) {
      this.mergeOptions.fetchSuggestions(queryString, (results) => {
        this.$refs.autocomplete.$refs.suggestions.showPopper =
          results && results.length

        cb(results)
      })
    },

    _handleSelect(item) {
      if (item.location) {
        let location = item.location
        if (typeof location === 'string') {
          location = location.split(',')
        }

        let marker = null
        if (this.mergeOptions.marker) {
          marker = new Marker(location, {
            ...this.mergeOptions.markerOptions,
            ...(item.markerId ? { id: item.markerId } : {}),
          })

          if (this.mergeOptions.infoWindow) {
            let content = ''
            if (this.$scopedSlots.infoWindow) {
              content = new Vue({
                render: (h) => this.$scopedSlots.infoWindow?.({ item }),
              }).$mount().$el
            } else {
              content = item[this.mergeOptions.valueKey]
            }

            marker.setInfoWindow({
              ...this.mergeOptions.infoWindowOptions,
              content,
            })
          }
        }

        const showMarker = () => {
          if (marker) {
            this.geometries = [marker]
            this.$nextTick(() => {
              if (this.mergeOptions.infoWindowOptions.visible) {
                marker.openInfoWindow()
              }
            })
          }
        }

        if (this.mergeOptions.autoCenter) {
          this.map.flyTo(
            {
              ...this.mergeOptions.autoCenterView,
              center: location,
            },
            this.mergeOptions.autoCenterOptions,
            (frame) => {
              if (frame.state.playState === 'finished') {
                showMarker()
              }

              this.mergeOptions.autoCenterFrame &&
                this.mergeOptions.autoCenterFrame(frame)
            }
          )
        } else {
          showMarker()
        }
      }

      this.$emit('select', item, this.geometries)
    },

    _handleChange(val) {
      if (!val) {
        this.geometries = []
      }

      this.$emit('change', val)
    },

    setMarkerOptions(index, options) {
      const marker = this.geometries[index]
      if (marker) {
        marker.setOptions(options)
      }
      return this
    },

    getMarker(index) {
      return this.geometries[index]
    },

    getInfoWindow(index) {
      const marker = this.geometries[index]
      if (!marker) return null
      return marker.getInfoWindow()
    },

    setInfoWindowOptions(index, options) {
      const marker = this.geometries[index]
      if (marker) {
        const infoWindow = marker.getInfoWindow()
        if (infoWindow) {
          infoWindow.setOptions(options)
        }
      }
      return this
    },

    _mapClick() {
      this.blur()
    },

    focus() {
      this.$refs.autocomplete.focus()
      return this
    },

    blur() {
      this.$refs.autocomplete?.$refs?.input?.blur()
      this.$refs.autocomplete.$refs.suggestions.showPopper = false
      return this
    },
  },
}
</script>
