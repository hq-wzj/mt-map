<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
    >
      <mt-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <mt-map-vector-layer id="v">
        <mt-map-marker
          :coordinates="[-0.109049, 51.49856]"
          :symbol="{
            markerType: 'ellipse',
            markerFill: {
              type: 'linear',
              places: [0, 0, 1, 1],
              colorStops: [
                [0.0, '#fff'],
                [0.5, '#fff27e'],
                [1, '#f87e4b'],
              ],
            },
            markerLineWidth: 0,
            markerWidth: 100,
            markerHeight: 100,
          }"
        ></mt-map-marker>

        <mt-map-marker
          :coordinates="[-0.119049, 51.49856]"
          :symbol="{
            markerType: 'ellipse',
            markerFill: {
              type: 'radial',
              colorStops: [
                [0.0, 'rgba(216,115,149,0)'],
                [0.5, 'rgba(216,115,149,1)'],
                [1.0, 'rgba(216,115,149,1)'],
              ],
            },
            markerLineWidth: 0,
            markerWidth: 100,
            markerHeight: 100,
          }"
        ></mt-map-marker>
      </mt-map-vector-layer>
    </mt-map>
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
    }
  },
  methods: {},
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
}
</style>
