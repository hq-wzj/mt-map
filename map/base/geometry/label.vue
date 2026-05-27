<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
    >
      <mt-map-tile-layer
        id="tile"
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <mt-map-vector-layer id="v">
        <mt-map-label
          content="label without box"
          :coordinates="[-0.126049, 51.496568]"
          :width="200"
          :height="90"
          :options="{
            draggable: true,
            textSymbol: {
              textFaceName: 'monospace',
              textFill: '#34495e',
              textHaloFill: '#fff',
              textHaloRadius: 4,
              textSize: 18,
              textWeight: 'bold',
              textVerticalAlignment: 'top',
            },
          }"
        ></mt-map-label>

        <mt-map-label
          content="label with box"
          :coordinates="[-0.109049, 51.496568]"
          :width="200"
          :height="90"
          :options="{
            draggable: true,
            boxStyle: {
              padding: [12, 8],
              verticalAlignment: 'top',
              horizontalAlignment: 'left',
              minWidth: 200,
              minHeight: 30,
              symbol: {
                markerType: 'square',
                markerFill: 'rgb(135,196,240)',
                markerFillOpacity: 0.9,
                markerLineColor: '#34495e',
                markerLineWidth: 1,
              },
            },
            textSymbol: {
              textFaceName: 'monospace',
              textFill: '#34495e',
              textHaloFill: '#fff',
              textHaloRadius: 4,
              textSize: 18,
              textWeight: 'bold',
              textVerticalAlignment: 'top',
            },
          }"
        ></mt-map-label>
      </mt-map-vector-layer>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 14,
      center: [-0.113049, 51.498568],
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
