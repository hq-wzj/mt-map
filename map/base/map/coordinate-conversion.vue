<template>
  <div class="map">
    <hq-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @ready="mapReady"
      @moving="update"
      @moveend="update"
      @zoomend="update"
    >
      <hq-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></hq-map-tile-layer>

      <div
        ref="coordinate"
        class="coordinate"
      ></div>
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
    mapReady(map) {
      this.map = map
      this.update()
    },
    update(e) {
      let map = this.map

      var projection = map.getProjection()
      var center = map.getCenter(),
        prj = projection.project(center),
        containerPoint = map.coordinateToContainerPoint(center).round()

      this.$refs.coordinate.innerHTML = `<div>
        Center : [${center.x.toFixed(5)}, ${center.y.toFixed(5)}] <br>
        Projected Coordinate : [${prj.x.toFixed(5)}, ${prj.y.toFixed(5)}] <br>
        ContainerPoint is the screen position in px from northwest of the map container. <br>
        ContainerPoint : [${containerPoint.x}, ${containerPoint.y}]
        </div>`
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
.coordinate {
  position: absolute;
  left: 0;
  top: 0;
  overflow: hidden;
  background-color: rgba(13, 13, 13, 0.5);
  width: 100%;
  height: 95px;
  padding: 10px;
  font: 13px bold sans-serif;
  color: #fff;
  box-sizing: border-box;
}
</style>
