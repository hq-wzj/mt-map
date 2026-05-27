<template>
  <div class="map">
    <hq-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
    >
      <hq-map-tile-layer
        id="tile"
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></hq-map-tile-layer>

      <hq-map-vector-layer id="v">
        <hq-map-text-box
          content="This is a textbox, with very long content"
          :coordinates="[-0.113049, 51.498568]"
          :width="200"
          :height="90"
          :options="{
            draggable: true,
            textStyle: {
              wrap: true, // auto wrap text
              padding: [12, 8], // padding of textbox
              verticalAlignment: 'top',
              horizontalAlignment: 'right',
              symbol: {
                textFaceName: 'monospace',
                textFill: '#34495e',
                textHaloFill: '#fff',
                textHaloRadius: 4,
                textSize: 18,
                textWeight: 'bold',
              },
            },
            boxSymbol: {
              // box's symbol
              markerType: 'square',
              markerFill: 'rgb(135,196,240)',
              markerFillOpacity: 0.9,
              markerLineColor: '#34495e',
              markerLineWidth: 1,
            },
          }"
        ></hq-map-text-box>
      </hq-map-vector-layer>
    </hq-map>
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
