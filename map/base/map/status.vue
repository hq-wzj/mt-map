<template>
  <div class="map">
    <mt-map
      :zoom.sync="zoom"
      :center.sync="center"
      :options="mapOptions"
      @ready="mapReady"
      @zoomend="getStatus"
      @moving="getStatus"
      @moveend="getStatus"
    >
      <mt-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <div
        ref="status"
        class="status"
      ></div>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 14,
      center: [-0.113049, 51.498568],
      centerCross: true,
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },
    }
  },

  methods: {
    mapReady(map) {
      this.map = map
      this.getStatus()
    },
    getStatus() {
      if (!this.map) return
      var extent = this.map.getExtent(),
        ex = [
          '{',
          'xmin:' + extent.xmin.toFixed(5),
          ', ymin:' + extent.ymin.toFixed(5),
          ', xmax:' + extent.xmax.toFixed(5),
          ', ymax:' + extent.xmax.toFixed(5),
          '}',
        ].join('')
      var center = this.map.getCenter()
      var mapStatus = [
        'Center : [' + [center.x.toFixed(5), center.y.toFixed(5)].join() + ']',
        'Extent : ' + ex,
        'Size : ' + this.map.getSize().toArray().join(),
        'Zoom : ' + this.map.getZoom(),
        'MinZoom : ' + this.map.getMinZoom(),
        'MaxZoom : ' + this.map.getMaxZoom(),
        'Projection : ' + this.map.getProjection().code,
        'zoom : ' + this.zoom,
        'center : ' + this.center.join(','),
      ]

      this.$refs.status.innerHTML = '<div>' + mapStatus.join('<br>') + '</div>'
    },
  },
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
  position: relative;
}
.status {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 180px;
  overflow: hidden;
  background-color: rgba(13, 13, 13, 0.5);
  padding: 10px;
  font: 13px bold sans-serif;
  color: #fff;
  box-sizing: border-box;
}
</style>
