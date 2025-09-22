import { mapFields } from './sharedFields';

export const barLineChartTemplate: any = {
  name: "BarLineChart",
  label: "Bar/Line Chart",
  fields: [
    {
      type: "string",
      name: "type",
      label: "Chart Type",
      options: [
        { label: "Bar", value: "bar" },
        { label: "Line", value: "line" },
      ],
      required: true
    },
    {
      name: "chartProps",
      type: "object",
      label: "Chart Props",
      fields: [
        {
          name: "chartTitle",
          label: "Chart Title",
          type: "string",
          required: true,
        },
        {
          type: "image",
          name: "file",
          label: "Chart Data",
          required: true
        },
      ],
      list: true
    },
  ]
}

export const sankeyChart: any = {
  name: "SankeyChart",
  label: "Sankey Chart",
  fields: [
    {
      name: "chartProps",
      type: "object",
      label: "Chart Props",
      fields: [
        {
          name: "chartTitle",
          label: "Chart Title",
          type: "string",
          required: true,
        },
        {
          type: "image",
          name: "file",
          label: "Chart Data",
          required: true
        },
      ],
    },
    {
      type: "image",
      name: "colorsFile",
      label: "Colors Data",
      required: true
    },

  ]
}

export const treeMapTemplate: any = {
  name: "TreeMapChart",
  label: "Tree Map",
  fields: [
    {
      name: "chartProps",
      type: "object",
      label: "Chart Props",
      fields: [
        {
          name: "chartTitle",
          label: "Chart Title",
          type: "string",
          required: true,
        },
        {
          type: "image",
          name: "file",
          label: "Chart Data",
          required: true
        },
      ],
    }
  ]
}

export const pieChartTemplate: any = {
  name: "PieChart",
  label: "Chart",
  fields: [
    {
      name: "chartProps",
      type: "object",
      label: "Chart Props",
      fields: [
        {
          name: "chartTitle",
          label: "Chart Title",
          type: "string",
          required: true,
        },
        {
          type: "image",
          name: "file",
          label: "Chart Data",
          required: true
        },
      ],
    }
  ]
}


export const quoteTemplate: any = {
  name: 'Quote',
  label: 'Quote',
  fields: [
    {
      type: 'string',
      name: 'text',
      label: 'Content',
      ui: {
        component: 'textarea',
      },
    },
    {
      type: 'string',
      name: 'quote',
      label: 'Quote',
      required: false,
      ui: {
        component: 'textarea',
      },
    },
  ],
};

export const calloutTemplate: any = {
  name: 'Callout',
  label: 'Callout',
  fields: [
    {
      type: 'string',
      name: 'text',
      label: 'Content',
      isBody: true,

      ui: {
        component: 'textarea',
      },
    },
    {
      type: 'string',
      name: 'quote',
      label: 'Credit',
      required: false,
    },
    {
      type: 'string',
      name: 'ctaText',
      label: 'Button Text',
      required: false,
    },
    {
      type: 'string',
      name: 'ctaLink',
      label: 'Button Link',
      required: false,
    },
    {
      type: 'image',
      name: 'image',
      label: 'Image',
      required: false,
    },
  ],
};

export const buttonTemplate: any = {
  name: 'Button',
  label: 'Button',
  fields: [
    {
      name: 'text',
      label: 'Text',
      type: 'string',
    },
  ],
};

export const mapSectionFields = [
  {
    name: 'mapStart',
    type: 'object',
    required: false,
    label: 'Map Start',
    fields: mapFields,
  },
  {
    name: 'layers',
    label: 'Layers',
    type: 'object',
    list: true,
    fields: [
      {
        name: 'layerID',
        label: 'Layer ID',
        required: true,
        type: 'string',
      },
      {
        name: 'layerName',
        label: 'Layer Name',
        required: true,
        type: 'string',
      },
    ],
  },
  {
    name: 'mapSections',
    label: 'Map Section',
    list: true,
    type: 'object',
    fields: [
      {
        name: 'mapUpdate',
        type: 'object',
        label: 'Map Update',
        fields: mapFields as any,
      },
      {
        name: 'title',
        label: 'Section Title',
        type: 'string',
        required: false,
      },
      {
        name: 'content',
        label: 'Section Content',
        type: 'string',
        required: true,
        ui: {
          component: 'textarea',
        },
      },
      {
        name: 'layerUpdates',
        label: 'Map Layer updates',
        list: true,
        required: false,
        type: 'object',
        fields: [
          {
            name: 'name',
            label: 'Layer Name',
            type: 'string',
          },
          {
            name: 'filter',
            label: 'Filter  Equation',
            type: 'string',
          },
        ],
      },
    ],
  },
];

export const mapSection: any = {
  name: 'MapSections',
  label: 'Map Sections',
  fields: mapSectionFields,
};

export const textAndImage: any = {
  name: 'TextAndImage',
  label: 'Image and Citation',
  fields: [
    {
      type: 'string',
      name: 'text',
      label: 'Content',
      ui: {
        component: 'textarea',
      },
    },
    {
      type: 'image',
      name: 'image',
      label: 'Image',
      required: false,
    },
  ],
};
