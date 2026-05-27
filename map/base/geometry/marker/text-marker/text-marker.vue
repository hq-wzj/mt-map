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
        <mt-map-marker
          :coordinates="[-0.113049, 51.49856]"
          :options="{
            properties: {
              name: 'Text\nsub text',
            },
            symbol: {
              textFaceName: 'sans-serif',
              textName: '{name}', //value from name in geometry's properties
              textWeight: 'normal', //'bold', 'bolder'
              textStyle: 'normal', //'italic', 'oblique'
              textSize: 40,
              textFont: null, //same as CanvasRenderingContext2D.font, override textName, textWeight and textStyle
              textFill: '#34495e',
              textOpacity: 1,
              textHaloFill: '#fff',
              textHaloRadius: 5,
              textWrapWidth: null,
              textWrapCharacter: '\n',
              textLineSpacing: 0,

              textDx: 0,
              textDy: 0,

              textHorizontalAlignment: 'middle', //left | middle | right | auto
              textVerticalAlignment: 'middle', // top | middle | bottom | auto
              textAlign: 'center', //left | right | center | auto
            },
          }"
        ></mt-map-marker>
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
