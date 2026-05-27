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
            [-0.113049 - 0.1, 51.49856],
            [-0.113049 + 0.1, 51.49856],
            [-0.113049 + 0.1, 51.49856 - 0.1],
            [-0.113049 - 0.1, 51.49856 - 0.1],
            [-0.113049 - 0.1, 51.49856],
          ]"
          :symbol="{
            lineColor: '#1bbc9b',
            lineWidth: 8,
            textName: 'line',
            textPlacement: 'line',
            textSize: 20,
            textDy: -20,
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
