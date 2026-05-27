<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @ready="mapReady"
    >
      <mt-map-tile-layer
        id="tile"
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <mt-map-area-tool
        ref="tool"
        :mode="toolMode"
        :enable.sync="toolEnable"
      ></mt-map-area-tool>

      <mt-map-toolbar
        :items="items"
        position="top-right"
      ></mt-map-toolbar>
    </mt-map>
  </div>
</template>

<script>
const GeoTypes = [
  'Polygon',
  'Circle',
  'Ellipse',
  'Rectangle',
  'FreeHandPolygon',
]

export default {
  data() {
    return {
      zoom: 14,
      center: [-0.113049, 51.498568],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },

      toolEnable: false,
      toolMode: GeoTypes[0],
      items: [
        {
          item: 'Shape',
          children: GeoTypes.map((item) => ({
            item,
            click: this.changeType,
          })),
        },
        {
          item: 'Enable',
          click: this.enable,
        },
        {
          item: 'Disable',
          click: this.disable,
        },
        {
          item: 'Clear',
          click: this.clear,
        },
      ],
    }
  },
  methods: {
    mapReady(map) {
      this.map = map
    },
    changeType(e) {
      this.toolMode = e.target.item
      this.toolEnable = true
    },
    enable() {
      this.toolEnable = true
    },
    disable() {
      this.toolEnable = false
    },
    clear() {
      this.$refs.tool.clear()
    },
  },
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
}
</style>
