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

      <hq-map-ui-marker-cluster-layer
        ref="layer"
        id="layer"
        :options="layerOptions"
      >
      </hq-map-ui-marker-cluster-layer>
    </hq-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 11,
      center: [121.52413252, 31.14154476],
      mapOptions: {
        minZoom: 0,
        maxZoom: 18,
        pitch: 0,
        centerCross: true,
      },

      layerOptions: {
        createMarker: (feature) => this.createMarker(feature),
      },

      icon: require(`./marker.png`),
    }
  },

  mounted() {
    this.load()
  },

  methods: {
    async load() {
      let data = (await import('./geojsonData.js')).default
      this.$refs.layer.setData(data)
    },

    createMarker(feature) {
      const { UIMarker } = this.$maptalks.ui

      const cluster = feature.properties.cluster
      const coordinate = feature.geometry.coordinates

      let marker
      if (!cluster) {
        marker = new UIMarker(coordinate, {
          content: '<img class="marker-icon" src="' + this.icon + '"/>',
        })
      } else {
        const count = feature.properties.point_count
        const size = count < 100 ? 'small' : count < 1000 ? 'medium' : 'large'
        marker = new UIMarker(coordinate, {
          content: `<div class="marker-cluster marker-cluster-${size}">${count}</div>`,
        })
      }

      // marker.on('click', markerClick)
      return marker
    },
  },
}
</script>

<style lang="less">
.map {
  width: 100%;
  height: 500px;
}

.marker-icon {
  width: 29px;
  height: 41px;
  max-width: initial !important;
  cursor: pointer;
}

.marker-cluster-small {
  background-color: rgba(181, 226, 140, 1);
}

.marker-cluster-small div {
  background-color: rgba(110, 204, 57, 1);
}

.marker-cluster-medium {
  background-color: rgba(241, 211, 87, 1);
  animation: highlightpoint 2s infinite;
}

.marker-cluster-medium div {
  background-color: rgba(240, 194, 12, 1);
}

.marker-cluster-large {
  background-color: rgba(253, 156, 115, 1);
}

.marker-cluster-large div {
  background-color: rgba(241, 128, 23, 1);
}

.marker-cluster {
  background-clip: padding-box;
  border-radius: 20px;
}

.marker-cluster div {
  width: 30px;
  height: 30px;
  margin-left: 5px;
  margin-top: 5px;
  text-align: center;
  border-radius: 15px;
  font: 12px 'Helvetica Neue', Arial, Helvetica, sans-serif;
}

.marker-cluster span {
  line-height: 30px;
}

.marker-cluster {
  width: 40px;
  height: 40px;
  text-align: center;
  line-height: 40px;
  font-size: 12px;
  cursor: pointer;
}

@keyframes highlightpoint {
  0% {
    transform: scale(1);
    opacity: 0.9;
  }

  100% {
    transform: scale(1.5);
    opacity: 0.1;
  }
}
</style>
