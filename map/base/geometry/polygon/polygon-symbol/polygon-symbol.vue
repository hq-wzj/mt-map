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
        <mt-map-polygon
          :coordinates="[
            [-0.113049 - 0.2, 51.49856 + 0.1],
            [-0.113049 + 0.2, 51.49856 + 0.1],
            [-0.113049 + 0.2, 51.49856 - 0.1],
            [-0.113049 - 0.2, 51.49856 - 0.1],
          ]"
          :options="{
            symbol: {
              polygonFill: 'rgb(135,196,240)',
              polygonOpacity: 0.5,
              lineColor: '#1bbc9b',
              lineWidth: 6,
              lineJoin: 'round', //miter, round, bevel
              lineCap: 'round', //butt, round, square
              lineDasharray: null, //dasharray, e.g. [10, 5, 5]
              lineOpacity: 1,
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
      zoom: 10,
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
