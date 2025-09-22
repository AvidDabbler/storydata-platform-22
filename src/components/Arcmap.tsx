import { MapLayers } from "./layer";
import Map from '@arcgis/core/Map';
import SceneView from '@arcgis/core/views/SceneView';
import type { Layers } from '../../tina/__generated__/types';

import { useEffect, useRef, useState } from 'react';

import '@arcgis/core/assets/esri/themes/light/main.css'; // ArcGIS CSS


export const getClientLayers = async (layerIDs: string[]) => {
  const layers = await fetch("/layers")
  const json = await layers.json()
  const filtered = json.layers.filter((layer: any) => layerIDs.includes(layer.data.layerID))
  return filtered;
}

const ArcGISMap = ({
  lon,
  lat,
  alt,
  layers,
}: {
  lon: number;
  lat: number;
  alt: number;
  layers: Layers[];
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [_map, setMap] = useState<any>(null)
  const [_view, setView] = useState<any>(null)
  const loadMap = async () => {
    if (!mapRef.current) return;

    // Create Map
    const map = new Map({
      basemap: 'hybrid',
      ground: 'world-elevation', // Helps with terrain rendering
    });

    // Create SceneView
    const view = new SceneView({
      container: mapRef.current, // Correctly setting container
      map: map,
      camera: {
        position: [lon, lat, alt] as any, // Longitude, Latitude, Altitude
        tilt: 45,
      },
      // ui: { components: [] }, // Removes all UI widgets
    });

    setView(view)
    setMap(map)

    // Disable user interactions
    // view.on('drag', (event) => event.stopPropagation());
    view.on('mouse-wheel', (event) => event.stopPropagation());
    view.on('double-click', (event) => event.stopPropagation());
    view.on('click', (event) => event.stopPropagation());
    view.on('key-down', (event) => event.stopPropagation());

    // @ts-ignore
    window.arcgis = { view, map };
    return () => {
      view.destroy();
    };
  }

  // @ts-ignore
  useEffect(() => loadMap(), [])

  return (
    <>
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      {_map && _view && <MapLayers layers={layers} map={_map} view={_view} />}
    </>
  )
};

export default ArcGISMap;


