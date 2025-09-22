import type { Collection } from 'tinacms';

export const timelineCollection: Collection = {
  label: "Timeline",
  name: "timeline",
  path: "src/content/timeline",
  format: "json",
  fields: [
    {
      type: "string",
      label: "title",
      name: "title",
      isTitle: true,
      required: true,
    },
    {
      type: "object",
      name: "events",
      required: true,
      label: "Event",
      list: true,
      fields: [
        {
          type: "string",
          name: "title",
          isTitle: true,
          required: true,
          label: "Event Title",
        },
        {
          type: "string",
          name: "label",
          label: "Event label",
          required: true,
        },
        {
          type: "image",
          name: "image",
          label: "Image",
        },
        {
          type: "string",
          name: "imageAlt",
          label: "Image Alt Text",
        },
        {
          type: "string",
          name: "description",
          label: "Description",
          required: true,
          ui: {
            component: "textarea",
          },
        },
      ],
    }
  ],
}
