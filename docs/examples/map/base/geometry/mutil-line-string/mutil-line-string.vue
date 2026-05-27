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
        <mt-map-multi-line-string
          :coordinates="coordinates"
          :options="{
            arrowStyle: null, // arrow-style : now we only have classic
            arrowPlacement: 'vertex-last', // arrow's placement: vertex-first, vertex-last, vertex-firstlast, point
            visible: true,
            editable: true,
            cursor: null,
            draggable: false,
            dragShadow: false, // display a shadow during dragging
            drawOnAxis: null, // force dragging stick on a axis, can be: x, y
            symbol: {
              lineColor: '#1bbc9b',
              lineWidth: 3,
            },
          }"
        ></mt-map-multi-line-string>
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
      coordinates: [
        [
          [-0.131049, 51.503568],
          [-0.107049, 51.503568],
        ],
        [
          [-0.131049, 51.498568],
          [-0.107049, 51.498568],
        ],
        [
          [-0.131049, 51.493568],
          [-0.107049, 51.493568],
        ],
      ],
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
