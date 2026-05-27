<template>
  <div class="map">
    <hq-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
    >
      <hq-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></hq-map-tile-layer>

      <hq-map-vector-layer id="v">
        <hq-map-marker
          :coordinates="[-0.113049 - 0.02, 51.49856]"
          :symbol="{
            markerType: 'ellipse',
            markerFill: 'rgb(135,196,240)',
            markerFillOpacity: 1,
            markerLineColor: '#34495e',
            markerLineWidth: 3,
            markerLineOpacity: 1,
            markerLineDasharray: [],
            markerWidth: 40,
            markerHeight: 40,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          }"
        ></hq-map-marker>

        <hq-map-marker
          :coordinates="[-0.113049 - 0.015, 51.49856]"
          :symbol="{
            markerType: 'cross',
            markerFill: 'rgb(135,196,240)',
            markerFillOpacity: 1,
            markerLineColor: '#34495e',
            markerLineWidth: 3,
            markerLineOpacity: 1,
            markerLineDasharray: [],
            markerWidth: 40,
            markerHeight: 40,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          }"
        ></hq-map-marker>

        <hq-map-marker
          :coordinates="[-0.113049 - 0.01, 51.49856]"
          :symbol="{
            markerType: 'x',
            markerFill: 'rgb(135,196,240)',
            markerFillOpacity: 1,
            markerLineColor: '#34495e',
            markerLineWidth: 3,
            markerLineOpacity: 1,
            markerLineDasharray: [],
            markerWidth: 40,
            markerHeight: 40,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          }"
        ></hq-map-marker>

        <hq-map-marker
          :coordinates="[-0.113049 - 0.005, 51.49856]"
          :symbol="{
            markerType: 'triangle',
            markerFill: 'rgb(135,196,240)',
            markerFillOpacity: 1,
            markerLineColor: '#34495e',
            markerLineWidth: 3,
            markerLineOpacity: 1,
            markerLineDasharray: [],
            markerWidth: 40,
            markerHeight: 40,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          }"
        ></hq-map-marker>

        <hq-map-marker
          :coordinates="[-0.113049, 51.49856]"
          :symbol="{
            markerType: 'square',
            markerFill: 'rgb(135,196,240)',
            markerFillOpacity: 1,
            markerLineColor: '#34495e',
            markerLineWidth: 3,
            markerLineOpacity: 1,
            markerLineDasharray: [],
            markerWidth: 40,
            markerHeight: 40,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          }"
        ></hq-map-marker>

        <hq-map-marker
          :coordinates="[-0.113049 + 0.005, 51.49856]"
          :symbol="{
            markerType: 'diamond',
            markerFill: 'rgb(135,196,240)',
            markerFillOpacity: 1,
            markerLineColor: '#34495e',
            markerLineWidth: 3,
            markerLineOpacity: 1,
            markerLineDasharray: [],
            markerWidth: 40,
            markerHeight: 40,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          }"
        ></hq-map-marker>

        <hq-map-marker
          :coordinates="[-0.113049 + 0.01, 51.49856]"
          :symbol="{
            markerType: 'bar',
            markerFill: 'rgb(135,196,240)',
            markerFillOpacity: 1,
            markerLineColor: '#34495e',
            markerLineWidth: 3,
            markerLineOpacity: 1,
            markerLineDasharray: [],
            markerWidth: 30,
            markerHeight: 60,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          }"
        ></hq-map-marker>

        <hq-map-marker
          :coordinates="[-0.113049 + 0.015, 51.49856]"
          :symbol="{
            markerType: 'pie',
            markerFill: 'rgb(135,196,240)',
            markerFillOpacity: 1,
            markerLineColor: '#34495e',
            markerLineWidth: 3,
            markerLineOpacity: 1,
            markerLineDasharray: [],
            markerWidth: 40,
            markerHeight: 40,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          }"
        ></hq-map-marker>

        <hq-map-marker
          :coordinates="[-0.113049 + 0.02, 51.49856]"
          :symbol="{
            markerType: 'pin',
            markerFill: 'rgb(135,196,240)',
            markerFillOpacity: 1,
            markerLineColor: '#34495e',
            markerLineWidth: 3,
            markerLineOpacity: 1,
            markerLineDasharray: [],
            markerWidth: 40,
            markerHeight: 40,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          }"
        ></hq-map-marker>

        <hq-map-marker
          :coordinates="[-0.113049 + 0.022, 51.49856]"
          :symbol="{
            markerType: 'rectangle',
            markerFill: 'rgb(135,196,240)',
            markerFillOpacity: 1,
            markerLineColor: '#34495e',
            markerLineWidth: 3,
            markerLineOpacity: 1,
            markerLineDasharray: [],
            markerWidth: 60,
            markerHeight: 40,
            markerDx: 0,
            markerDy: 0,
            markerOpacity: 1,
          }"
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
