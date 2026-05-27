<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @click="mapClick"
    >
      <mt-map-tile-layer
        id="tile"
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <mt-map-marker-cluster-layer
        id="layer"
        :geometries="geometries"
        :options="layerOptions"
        ref="layer"
      >
      </mt-map-marker-cluster-layer>

      <mt-map-panel
        position="top-left"
        :draggable="false"
        custom
      >
        <el-button @click="reload">reload</el-button>
      </mt-map-panel>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 14,
      center: [175.27, -37.79],
      mapOptions: {
        minZoom: 0,
        maxZoom: 18,
        centerCross: true,
      },

      layerOptions: {
        noClusterWithOneMarker: true,
        maxClusterZoom: 18,
        //"count" is an internal variable: marker count in the cluster.
        symbol: [
          {
            markerType: 'ellipse',
            markerFill: {
              property: 'count',
              type: 'interval',
              stops: [
                [0, 'rgb(135, 196, 240)'],
                [9, '#1bbc9b'],
                [99, 'rgb(216, 115, 149)'],
              ],
            },
            markerLineOpacity: 1,
            markerLineWidth: 3,
            markerLineColor: '#fff',
            markerWidth: {
              property: 'count',
              type: 'interval',
              stops: [
                [0, 40],
                [9, 60],
                [99, 80],
              ],
            },
            markerHeight: {
              property: 'count',
              type: 'interval',
              stops: [
                [0, 40],
                [9, 60],
                [99, 80],
              ],
            },
          },
        ],
        drawClusterText: true,
      },

      geometries: [],
    }
  },

  mounted() {
    this.load()
  },

  methods: {
    async load() {
      let data1 = await import('./realworld.50000.1')
      data1 = data1.default

      const { Marker } = this.$maptalks
      const markers = []
      data1.forEach((item) => markers.push(new Marker([item[1], item[0]])))

      this.geometries = markers
    },
    async reload() {
      let data1 = await import('./realworld.50000.1')
      data1 = data1.default

      const { Marker } = this.$maptalks

      let markers = []
      data1.forEach((item) => markers.push(new Marker([item[1], item[0]])))

      this.geometries = markers
    },
    mapClick(e) {
      console.log(this.$refs.layer.identify(e.coordinate))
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
