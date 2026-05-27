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

      <mt-map-draw-tool
        :mode="toolMode"
        :enable.sync="toolEnable"
        :once="true"
        @drawend="drawend"
      ></mt-map-draw-tool>

      <mt-map-vector-layer
        id="v"
        :geometries="geometries"
        @click="geometryClick"
      ></mt-map-vector-layer>

      <mt-map-toolbar
        :items="items"
        position="top-right"
      ></mt-map-toolbar>
    </mt-map>
  </div>
</template>

<script>
const GeoTypes = [
  'Point',
  'LineString',
  'Polygon',
  'Circle',
  'Ellipse',
  'Rectangle',
  'FreeHandLineString',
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

      geometries: [],
      toolEnable: false,
      toolMode: GeoTypes[0],
      items: [
        {
          item: 'Shape',
          children: GeoTypes.map((item) => ({
            item,
            click: this.draw,
          })),
        },
        {
          item: 'Disable',
          click: this.disable,
        },
        {
          item: 'Clear',
          click: this.clear,
        },
        {
          item: 'Edit',
          click: this.edit,
        },
        {
          item: 'End Edit',
          click: this.cancelEdit,
        },
      ],
    }
  },
  methods: {
    mapReady(map) {
      this.map = map
    },
    draw(e) {
      this.toolMode = e.target.item
      this.toolEnable = true
    },
    disable() {
      this.toolEnable = false
    },
    clear() {
      this.geometries = []
    },
    drawend(e) {
      this.geometries.push(e.geometry)
    },
    edit() {
      this.geometries.forEach((geometry) => geometry.startEdit())
    },
    cancelEdit() {
      this.geometries.forEach((geometry) => geometry.endEdit())
    },
    geometryClick(e) {
      e.target.startEdit()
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
