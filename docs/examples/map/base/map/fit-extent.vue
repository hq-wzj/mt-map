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
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <mt-map-panel custom>
        <div
          class="pane"
          @click="fitExtent"
        >
          Fit to extent
        </div>
      </mt-map-panel>

      <mt-map-vector-layer id="v">
        <mt-map-polygon
          id="p"
          :coordinates="[
            [center[0] - 0.005, center[1] + 0.005],
            [center[0] + 0.005, center[1] + 0.005],
            [center[0] + 0.005, center[1] - 0.005],
            [center[0] - 0.005, center[1] - 0.005],
          ]"
          :options="{
            symbol: {
              polygonFill: '#fff',
              polygonOpacity: 0.5,
            },
          }"
        ></mt-map-polygon>
      </mt-map-vector-layer>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 14,
      center: [-0.113049, 51.498568],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },
    }
  },

  methods: {
    mapReady(map) {
      this.map = map
    },
    fitExtent() {
      let polygon = this.map.getLayer('v').getGeometryById('p')
      this.map.fitExtent(polygon.getExtent(), 0)
    },
  },
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
}
.pane {
  background: #34495e;
  line-height: 28px;
  color: #fff;
  z-index: 10;
  position: absolute;
  top: 20px;
  right: 20px;
  text-align: left;
  padding: 0 10px;
  min-width: 28px;
  min-height: 28px px;
  white-space: nowrap;
  cursor: pointer;
}
</style>
