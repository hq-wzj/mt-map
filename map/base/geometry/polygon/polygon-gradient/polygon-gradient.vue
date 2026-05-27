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
            [-0.113049 - 0.05, 51.49856 + 0.025],
            [-0.113049 + 0.05, 51.49856 + 0.025],
            [-0.113049 + 0.05, 51.49856 - 0.025],
            [-0.113049 - 0.05, 51.49856 - 0.025],
          ]"
          :options="{
            symbol: {
              polygonFill: {
                type: 'linear',
                colorStops: [
                  [0.0, '#fff'],
                  [0.5, '#fff27e'],
                  [1, '#f87e4b'],
                ],
              },
              polygonOpacity: 1,
              lineColor: '#fff',
            },
          }"
          @ready="(polygon) => polygon.translate(-0.3, 0)"
        ></mt-map-polygon>

        <mt-map-polygon
          :coordinates="[
            [-0.113049 - 0.05, 51.49856 + 0.025],
            [-0.113049 + 0.05, 51.49856 + 0.025],
            [-0.113049 + 0.05, 51.49856 - 0.025],
            [-0.113049 - 0.05, 51.49856 - 0.025],
          ]"
          :options="{
            symbol: {
              polygonFill: {
                type: 'linear',
                places: [0, 0, 1, 1],
                colorStops: [
                  [0.0, '#fff'],
                  [0.5, '#fff27e'],
                  [1, '#f87e4b'],
                ],
              },
              polygonOpacity: 1,
              lineColor: '#fff',
            },
          }"
          @ready="(polygon) => polygon.translate(-0.15, 0)"
        ></mt-map-polygon>

        <mt-map-polygon
          :coordinates="[
            [-0.113049 - 0.05, 51.49856 + 0.025],
            [-0.113049 + 0.05, 51.49856 + 0.025],
            [-0.113049 + 0.05, 51.49856 - 0.025],
            [-0.113049 - 0.05, 51.49856 - 0.025],
          ]"
          :options="{
            symbol: {
              polygonFill: {
                type: 'radial',
                colorStops: [
                  [0.0, 'rgba(216,115,149,0)'],
                  [0.5, 'rgba(216,115,149,1)'],
                  [1.0, 'rgba(216,115,149,1)'],
                ],
              },
              polygonOpacity: 1,
              lineWidth: 0,
            },
          }"
          @ready="(polygon) => polygon.translate(0.15, 0)"
        ></mt-map-polygon>

        <mt-map-polygon
          :coordinates="[
            [-0.113049 - 0.05, 51.49856 + 0.025],
            [-0.113049 + 0.05, 51.49856 + 0.025],
            [-0.113049 + 0.05, 51.49856 - 0.025],
            [-0.113049 - 0.05, 51.49856 - 0.025],
          ]"
          :options="{
            symbol: {
              polygonFill: {
                type: 'radial',
                places: [0.5, 0.5, 1, 1, 1, 0.1],
                colorStops: [
                  [0.0, '#1bbc9b'],
                  [0.55, 'rgb(135,196,240)'],
                  [1.0, '#34495e'],
                ],
              },
              polygonOpacity: 1,
              lineColor: '#fff',
            },
          }"
          @ready="(polygon) => polygon.translate(0.3, 0)"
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
