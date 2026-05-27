<template>
  <div class="map">
    <hq-map
      ref="map"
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

      <hq-map-particle-layer
        id="particle"
        :getParticles="getParticles"
      ></hq-map-particle-layer>

      <hq-map-vector-layer id="v">
        <hq-map-marker
          :coordinates="[107.3359114094676, 35.0459837016688]"
          :options="{
            symbol: {
              markerType: 'cross',
              markerWidth: 10,
              markerHeight: 10,
              markerLineWidth: 2,
            },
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
      zoom: 2,
      center: [107.3359114094676, 35.0459837016688],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },
    }
  },
  methods: {
    getParticles(t) {
      const map = this.$refs.map.getMap()
      const center = map.getCenter()
      const radius = 3000000

      const point = map.coordinateToContainerPoint(center)
      const angle = (((t / 16) % 360) * Math.PI) / 180
      const pxLen = map.distanceToPixel(radius, radius)
      const r = pxLen.width
      const x = r * Math.cos(angle),
        y = r * Math.sin(angle)
      return [
        {
          point: point.add(x, y),
          r: 4,
          color: 'rgb(135,196,240)',
        },
      ]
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
