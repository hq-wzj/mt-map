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
            [-0.113049 - 0.01, 51.49856],
            [-0.113049, 51.49856],
          ]"
          :symbol="{
            // linear gradient
            lineColor: {
              type: 'linear',
              colorStops: [
                [0.0, 'red'],
                [1 / 4, 'orange'],
                [2 / 4, 'green'],
                [3 / 4, 'aqua'],
                [1.0, 'white'],
              ],
            },
            lineWidth: 10,
          }"
        ></mt-map-line-string>

        <mt-map-line-string
          :coordinates="[
            [-0.113049 - 0.015, 51.49856 - 0.005],
            [-0.113049, 51.49856 - 0.005],
          ]"
          :symbol="{
            // radial gradient
            lineColor: {
              type: 'radial',
              colorStops: [
                [0.0, 'red'],
                [1 / 3, 'orange'],
                [2 / 3, 'green'],
                [1.0, 'white'],
              ],
            },
            lineWidth: 10,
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
