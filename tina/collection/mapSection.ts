import type { Collection } from 'tinacms';

export const sectionCollection: Collection = {
  name: 'section',
  label: 'Sections',
  path: 'src/content/section',
  format: 'mdx',
  fields: [
    // title: "The Complete Guide to Full Stack Web Development"
    {
      type: 'string',
      name: 'title',
      label: 'Title',
      isTitle: true,
      required: true,
    },
    // snippet: "Ornare cum cursus laoreet sagittis nunc fusce posuere per euismod dis vehicula a, semper fames lacus maecenas dictumst pulvinar neque enim non potenti. Torquent hac sociosqu eleifend potenti."
    {
      type: 'string',
      name: 'snippet',
      label: 'Snippet',
      isTitle: false,
      required: true,
    },
    // image: {
    //     src: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?&fit=crop&w=430&h=240",
    //     alt: "full stack web development"
    // }
    {
      type: 'image',
      label: 'Large Preview Image',
      name: 'largeImage',
    },
    {
      type: 'image',
      label: 'Preview Image',
      name: 'previewImage',
    },
    {
      type: 'image',
      label: 'Image',
      name: 'image',
    },
    // publishDate: "2022-11-08 11:39"
    {
      type: 'datetime',
      name: 'publishedDate',
      label: 'Published Date',
      required: true,
    },
    // category: "Tutorials"
    {
      type: 'string',
      name: 'category',
      label: 'Category',
      isTitle: false,
      required: true,
    },
    // author: "Janette Lynch"
    {
      type: 'string',
      name: 'author',
      label: 'Author',
      isTitle: false,
      required: true,
    },
    // tags: [webdev, tailwindcss, frontend]
    {
      type: 'string',
      name: 'tags',
      label: 'Tags',
      list: true,
      isTitle: false,
      required: true,
    },
    {
      name: 'lat',
      label: 'lat',
      type: 'number',
    },
    {
      name: 'lon',
      label: 'lon',
      type: 'number',
    },
    {
      name: 'alt',
      label: 'alt',
      type: 'number',
    },
    {
      type: 'rich-text',
      name: 'body',
      label: 'Body',
      isBody: true,
      templates: [
        {
          name: 'MapUpdate',
          label: 'MapUpdate',
          fields: [
            {
              name: 'lat',
              label: 'lat',
              type: 'number',
            },
            {
              name: 'lon',
              label: 'lon',
              type: 'number',
            },
            {
              name: 'alt',
              label: 'alt',
              type: 'number',
            },
          ],
        },
        {
          name: 'Button',
          label: 'Button',
          fields: [
            {
              name: 'text',
              label: 'Text',
              type: 'string',
            },
          ],
        },
      ],
    },
  ],
};
