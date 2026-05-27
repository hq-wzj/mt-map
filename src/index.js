import * as maptalks from 'maptalks'

import './utils/customMapOptions'

// Components
import HqMap from './components/HqMap.vue'

import HqMapGroupTileLayer from './components/layers/HqMapGroupTileLayer.vue'
import HqMapTileLayer from './components/layers/HqMapTileLayer.vue'
import HqMapVectorLayer from './components/layers/HqMapVectorLayer.vue'
import HqMapWmsLayer from './components/layers/HqMapWmsLayer.vue'
import HqMapImageLayer from './components/layers/HqMapImageLayer.vue'
import HqMapParticleLayer from './components/layers/HqMapParticleLayer.vue'

import HqMapMarker from './components/geometries/HqMapMarker.vue'
import HqMapLabel from './components/geometries/HqMapLabel.vue'
import HqMapLineString from './components/geometries/HqMapLineString.vue'
import HqMapPolygon from './components/geometries/HqMapPolygon.vue'
import HqMapCircle from './components/geometries/HqMapCircle.vue'
import HqMapEllipse from './components/geometries/HqMapEllipse.vue'
import HqMapRectangle from './components/geometries/HqMapRectangle.vue'
import HqMapSector from './components/geometries/HqMapSector.vue'
import HqMapTextBox from './components/geometries/HqMapTextBox.vue'

import HqMapMultiPoint from './components/multiGeometries/HqMapMultiPoint.vue'
import HqMapMultiLineString from './components/multiGeometries/HqMapMultiLineString.vue'
import HqMapMultiPolygon from './components/multiGeometries/HqMapMultiPolygon.vue'

import HqMapAttribution from './components/controllers/HqMapAttribution.vue'
import HqMapOverview from './components/controllers/HqMapOverview.vue'
import HqMapPanel from './components/controllers/HqMapPanel.vue'
import HqMapScale from './components/controllers/HqMapScale.vue'
import HqMapToolbar from './components/controllers/HqMapToolbar.vue'
import HqMapZoom from './components/controllers/HqMapZoom.vue'
import HqMapLayerSwitcher from './components/controllers/HqMapLayerSwitcher.vue'
import HqMapCompass from './components/controllers/HqMapCompass.vue'
import HqMapSearch from './components/controllers/HqMapSearch.vue'

import HqMapInfoWindow from './components/ui/HqMapInfoWindow.vue'
import HqMapTooltip from './components/ui/HqMapTooltip.vue'
import HqMapUiMarker from './components/ui/HqMapUiMarker.vue'
import HqMapMenu from './components/ui/HqMapMenu.vue'

import HqMapDrawTool from './components/tools/HqMapDrawTool.vue'
import HqMapDistanceTool from './components/tools/HqMapDistanceTool.vue'
import HqMapAreaTool from './components/tools/HqMapAreaTool.vue'

// plugin
import HqMapMarkerClusterLayer from './components/plugin/HqMapMarkerClusterLayer.vue'
import HqMapUiMarkerClusterLayer from './components/plugin/HqMapUiMarkerClusterLayer.vue'
import HqMapRoutePlayer from './components/plugin/HqMapRoutePlayer.vue'

const components = [
  HqMap,

  HqMapGroupTileLayer,
  HqMapTileLayer,
  HqMapVectorLayer,
  HqMapWmsLayer,
  HqMapImageLayer,
  HqMapParticleLayer,

  HqMapMarker,
  HqMapLabel,
  HqMapPolygon,
  HqMapLineString,
  HqMapCircle,
  HqMapEllipse,
  HqMapRectangle,
  HqMapSector,
  HqMapTextBox,

  HqMapMultiPoint,
  HqMapMultiLineString,
  HqMapMultiPolygon,

  HqMapAttribution,
  HqMapOverview,
  HqMapPanel,
  HqMapScale,
  HqMapToolbar,
  HqMapZoom,
  HqMapLayerSwitcher,
  HqMapCompass,
  HqMapSearch,

  HqMapDrawTool,
  HqMapDistanceTool,
  HqMapAreaTool,

  HqMapInfoWindow,
  HqMapTooltip,
  HqMapUiMarker,
  HqMapMenu,

  // plugin
  HqMapRoutePlayer,
  HqMapMarkerClusterLayer,
  HqMapUiMarkerClusterLayer,
]

const install = (Vue) => {
  components.forEach((comp) => {
    Vue.component(comp.name, comp)
  })
}

export default {
  maptalks,
  install,
  HqMap,
  HqMapGroupTileLayer,
  HqMapTileLayer,
  HqMapVectorLayer,
  HqMapWmsLayer,
  HqMapImageLayer,
  HqMapParticleLayer,
  HqMapMarker,
  HqMapLabel,
  HqMapPolygon,
  HqMapLineString,
  HqMapCircle,
  HqMapEllipse,
  HqMapRectangle,
  HqMapSector,
  HqMapMultiPoint,
  HqMapMultiLineString,
  HqMapMultiPolygon,
  HqMapAttribution,
  HqMapOverview,
  HqMapPanel,
  HqMapScale,
  HqMapToolbar,
  HqMapZoom,
  HqMapLayerSwitcher,
  HqMapCompass,
  HqMapSearch,
  HqMapDrawTool,
  HqMapDistanceTool,
  HqMapAreaTool,
  HqMapInfoWindow,
  HqMapTooltip,
  HqMapUiMarker,
  HqMapMenu,
  HqMapMarkerClusterLayer,
  HqMapUiMarkerClusterLayer,
  HqMapRoutePlayer,
}
