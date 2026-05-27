<template>
  <div class="map-base">
    <hq-map
      :zoom.sync="zoom"
      :center.sync="center"
      :options="mapOptions"
      @click="handleMapClick"
    >
      <hq-map-tile-layer
        id="tile"
        url-template="http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c']"
      ></hq-map-tile-layer>
      <!-- <hq-map-tile-layer
        id="tile"
        :tile-system="[1, 1, 0, 0]"
        :min-zoom="3"
        :max-zoom="17"
        :spatial-reference="{ projection: 'baidu' }"
        url-template="http://online{s}.map.bdimg.com/onlinelabel/?qt=tile&x={x}&y={y}&z={z}&styles=pl&scaler=1&p=1"
        :subdomains="[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]"
      ></hq-map-tile-layer> -->

      <hq-map-vector-layer id="vector">
        <hq-map-marker :coordinates="[105.08052356963802, 36.04231948670001]">
          <hq-map-info-window title="infoWindow">
            <div>info body</div>
          </hq-map-info-window>
        </hq-map-marker>
      </hq-map-vector-layer>
    </hq-map>
  </div>
</template>

<script>
export default {
  name: 'MapBase',
  data() {
    return {
      visible: true,
      center: [105.08052356963802, 36.04231948670001],
      zoom: 4,
      mapOptions: {},
    }
  },
  methods: {
    handleMapClick(event) {
      console.log(event)
    },
  },
}
</script>

<style lang="less" scoped>
.map-base {
  width: 100%;
  height: 500px;
}
</style>
