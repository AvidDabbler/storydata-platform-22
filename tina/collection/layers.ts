import type { Collection } from 'tinacms';

export const layersCollection: Collection = {
  name: 'layers',
  label: 'Layers',
  path: 'src/content/layers',
  format: 'mdx',
  fields: [
    {
      type: 'string',
      name: 'name',
      label: 'Name',
      isTitle: true,
      required: true,
    },
    {
      type: 'string',
      name: 'layerID',
      label: 'Layer ID',
      required: true,
    },
    {
      type: 'string',
      name: 'url',
      label: 'File URL',
      required: true,
    },
    {
      type: 'image',
      name: 'renderer',
      label: 'Renderer',
      required: false,
    },
    {
      type: 'string',
      name: 'type',
      label: 'Layer Type',
      options: [
        { label: 'CSV', value: 'csv' },
        { label: 'FeatureLayer', value: 'featurelayer' },
        { label: 'GeoJSON', value: 'geojson' },
      ]
    },
  ],
}

