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
            [-0.113049 - 0.0302, 51.49856 + 0.0081],
            [-0.113049 - 0.0369, 51.49856 + 0.0069],
            [-0.113049 - 0.0469, 51.49856 + 0.0032],
            [-0.113049 - 0.0414, 51.49856 - 0.003],
            [-0.113049 - 0.0378, 51.49856 - 0.008],
            [-0.113049 - 0.032, 51.49856 - 0.009],
          ]"
          :symbol="{
            lineColor: '#f00',
            shadowBlur: 10,
            shadowOffsetX: 10,
            shadowOffsetY: 10,
          }"
        ></mt-map-polygon>

        <mt-map-polygon
          :coordinates="[
            [-0.113049 - 0.0302, 51.49856 + 0.0081],
            [-0.113049 - 0.0369, 51.49856 + 0.0069],
            [-0.113049 - 0.0469, 51.49856 + 0.0032],
            [-0.113049 - 0.0414, 51.49856 - 0.003],
            [-0.113049 - 0.0378, 51.49856 - 0.008],
            [-0.113049 - 0.032, 51.49856 - 0.009],
          ]"
          :options="{
            smoothness: 0.5,
            symbol: [
              {
                lineColor: '#34495e',
                lineWidth: 3,
              },
              {
                markerType: 'ellipse',
                markerWidth: 8,
                markerHeight: 8,
                markerFill: '#f00',
                markerPlacement: 'vertex',
              },
            ],
          }"
        ></mt-map-polygon>

        <mt-map-line-string
          :coordinates="[
            [-0.113049 - 0.0302, 51.49856 + 0.0081],
            [-0.113049 - 0.0369, 51.49856 + 0.0069],
            [-0.113049 - 0.0469, 51.49856 + 0.0032],
            [-0.113049 - 0.0414, 51.49856 - 0.003],
            [-0.113049 - 0.0378, 51.49856 - 0.008],
            [-0.113049 - 0.032, 51.49856 - 0.009],
          ]"
          :symbol="{
            lineColor: '#f00',
            shadowBlur: 10,
            shadowOffsetX: 10,
            shadowOffsetY: 10,
          }"
          @ready="(line) => line.translate(0.04, 0)"
        ></mt-map-line-string>

        <mt-map-line-string
          :coordinates="[
            [-0.113049 - 0.0302, 51.49856 + 0.0081],
            [-0.113049 - 0.0369, 51.49856 + 0.0069],
            [-0.113049 - 0.0469, 51.49856 + 0.0032],
            [-0.113049 - 0.0414, 51.49856 - 0.003],
            [-0.113049 - 0.0378, 51.49856 - 0.008],
            [-0.113049 - 0.032, 51.49856 - 0.009],
          ]"
          :options="{
            smoothness: 0.5,
            symbol: [
              {
                lineColor: '#34495e',
                lineWidth: 3,
              },
              {
                markerType: 'ellipse',
                markerWidth: 8,
                markerHeight: 8,
                markerFill: '#f00',
                markerPlacement: 'vertex',
              },
            ],
          }"
          @ready="(line) => line.translate(0.04, 0)"
        ></mt-map-line-string>
      </mt-map-vector-layer>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 13,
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
