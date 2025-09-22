import GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer.js';
import CSVLayer from '@arcgis/core/layers/CSVLayer.js';
import type { Layers } from '../../tina/__generated__/types';
import FeatureLayer from '@arcgis/core/layers/FeatureLayer.js';

import { useEffect } from 'react';

import '@arcgis/core/assets/esri/themes/light/main.css'; // ArcGIS CSS

const getRendererJson = async (filePath: string | null | undefined) => {
  try {
    if (!filePath || filePath === "") {
      return null
    }
    const request = await fetch(
      process.env.NODE_ENV === "production" ?
        filePath :
        `/public/${filePath}`)
    const response = await request.json()
    return response
  }
  catch (e) {
    return null
  }
}


export const getClientLayers = async (layerIDs: string[]) => {
  const layers = await fetch("/layers")
  const json = await layers.json()
  const filtered = json.layers.filter((layer: any) => layerIDs.includes(layer.data.layerID))
  return filtered;
}


export const MapLayers = ({
  layers,
  view,
  map
}: {
  layers: Layers[];
  map: any;
  view: any;
}) => {
  const loadLayers = async () => {
    const layerIDs = layers.map(el => el.layerID)
    const layersInfo = await getClientLayers(layerIDs)
    if (layers && layersInfo.length > 0) {
      for (let el of layersInfo) {
        let layer: null | __esri.Layer | Promise<__esri.Layer> = null
        const renderer = await getRendererJson(el.data.renderer)
        switch (el.data.type) {
          case 'csv':

            layer = new CSVLayer({
              url: el.data.url,
              renderer: renderer ?? undefined
            })
            map.add(layer);
            continue;
          case 'featurelayer':

            layer = new FeatureLayer({
              url: el.data.url,
              renderer: renderer ?? undefined
            })
            map.add(layer);
            continue
          case 'geojson':

            layer = new GeoJSONLayer({
              url: el.data.url,
              renderer: renderer ?? undefined,
            })
            map.add(layer);
            continue
          default:
            console.error("layer type unknown: ", layer)
        }
        console.error("could not add layer to map: ", layer)
      }
    }
  }

  useEffect(() => {
    loadLayers();
  }, [])

  return null;
}


