<template>
  <div class="map">
    <hq-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @ready="mapReady"
    >
      <hq-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></hq-map-tile-layer>

      <hq-map-vector-layer id="v">
        <hq-map-marker
          v-for="item in markers"
          :key="item.index"
          :coordinates="item.coordinates"
          :options="item.options"
        ></hq-map-marker>
      </hq-map-vector-layer>
    </hq-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 14,
      center: [-0.113049, 51.49856],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },
      markers: [],
    }
  },
  methods: {
    mapReady(map) {
      var center = map.getCenter()

      this.markers = [
        center.sub(0.009, 0),
        center.sub(0.006, 0),
        center.sub(0.003, 0),
        center,
        center.add(0.003, 0),
        center.add(0.006, 0),
      ].map((coordinates, index) => ({
        index,
        coordinates,
        options: {
          symbol: {
            markerFile: require(`./${index + 1}.png`),
            markerWidth: 28,
            markerHeight: 40,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          },
        },
      }))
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
