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
          ]"
          :symbol="{
            linePatternFile: require('./pattern.png'),
            linePatternDx: 0,
            lineWidth: 10,
          }"
          @ready="lineReady"
        ></mt-map-line-string>
      </mt-map-vector-layer>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 12,
      center: [-0.113049, 51.49856],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },
    }
  },
  methods: {
    lineReady(line) {
      line.animate(
        {
          symbol: {
            // 20 is the width of pattern.png to ensure seamless animation
            linePatternDx: 20,
          },
        },
        {
          repeat: true,
        }
      )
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
