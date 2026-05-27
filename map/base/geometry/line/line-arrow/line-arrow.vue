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
          ]"
          :options="{
            arrowStyle: 'classic', // we only have one arrow style now
            arrowPlacement: 'vertex-firstlast', //vertex-first, vertex-last, vertex-firstlast, point
            symbol: {
              lineColor: '#1bbc9b',
              lineWidth: 8,
            },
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
