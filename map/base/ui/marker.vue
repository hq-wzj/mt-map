<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @click="handleMapClick"
      @ready="mapReady"
    >
      <mt-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <mt-map-ui-marker
        :coordinates="[107.3359114094676, 35.0459837016688]"
        draggable
        :single="false"
      >
        <div
          class="chart"
          ref="chart"
        ></div>
      </mt-map-ui-marker>

      <mt-map-ui-marker
        :coordinates="[107.3359114094676, 35.0459837016688]"
        draggable
        :single="false"
      >
        <div style="background: red">aaaaaa</div>
      </mt-map-ui-marker>
    </mt-map>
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
    mapReady() {
      this.createChart()
    },
    createChart() {
      var myChart = this.$echarts.init(this.$refs.chart)
      var option = {
        title: {
          x: 'center',
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} ({d}%)',
        },
        legend: {
          x: 'center',
          y: 'bottom',
          data: [
            'rose1',
            'rose2',
            'rose3',
            'rose4',
            'rose5',
            'rose6',
            'rose7',
            'rose8',
          ],
        },
        toolbox: {
          show: true,
          feature: {
            mark: { show: true },
            dataView: { show: true, readOnly: false },
            magicType: {
              show: true,
              type: ['pie', 'funnel'],
            },
            restore: { show: true },
            saveAsImage: { show: true },
          },
        },
        calculable: true,
        series: [
          {
            name: 'Area mode',
            type: 'pie',
            radius: [30, 110],
            center: ['50%', '50%'],
            roseType: 'area',
            data: [
              { value: 10, name: 'rose1' },
              { value: 5, name: 'rose2' },
              { value: 15, name: 'rose3' },
              { value: 25, name: 'rose4' },
              { value: 20, name: 'rose5' },
              { value: 35, name: 'rose6' },
              { value: 30, name: 'rose7' },
              { value: 40, name: 'rose8' },
            ],
          },
        ],
      }
      myChart.setOption(option)
    },

    handleMapClick(event) {
      console.log(event)
    },
  },
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
}
.chart {
  width: 300px;
  height: 300px;
}
</style>
