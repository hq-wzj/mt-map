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
        <mt-map-line-string
          :coordinates="[
            [4.460010082031204, 50.41204897711654],
            [3.7129397695312036, 51.05869036408862],
            [3.2295413320312036, 51.20347195727524],
            [1.0872073476562036, 51.27225609350862],
            [-0.15424773046879636, 51.505353427248],
          ]"
          :symbol="{
            lineColor: '#1bbc9b',
            lineWidth: 3,
            lineDasharray: [10, 10],
            markerFile: require('./plane.png'),
            markerPlacement: 'vertex', //vertex, line ,point, vertex-first, vertex-last, center
            markerRotation: 0.01,
            markerVerticalAlignment: 'middle',
            markerWidth: 30,
            markerHeight: 30,
          }"
        ></mt-map-line-string>
      </mt-map-vector-layer>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 7,
      center: [2.3039431874999536, 50.97239313116968],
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
