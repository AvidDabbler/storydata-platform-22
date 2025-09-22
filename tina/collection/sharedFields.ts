// NOTE: Lat and Lon must be strings
// Tina MDX components do not like negative
// numbers and break the rich text editor
export const mapFields: any = [
  {
    name: 'lat',
    label: 'Latitude',
    type: 'string',
    required: false,
  },
  {
    name: 'lon',
    label: 'Longitude',
    type: 'string',
    required: false,
  },
  {
    name: 'alt',
    label: 'Altitude',
    type: 'string',
    required: false,
  },
];

export const title: any = {
  type: 'string',
  name: 'title',
  label: 'Title',
  isTitle: true,
  required: true,
};

export const snippet: any = {
  type: 'string',
  name: 'snippet',
  label: 'Snippet',
  isTitle: false,
  required: true,
  ui: {
    component: 'textarea',
  },
};

// publishDate: "2022-11-08 11:39"
export const publishedDate: any = {
  type: 'datetime',
  name: 'publishedDate',
  label: 'Published Date',
  required: true,
};

export const largeImage: any = {
  type: 'image',
  label: 'Large Preview Image',
  name: 'largeImage',
};

export const previewImage: any = {
  type: 'image',
  label: 'Preview Image',
  name: 'previewImage',
};

export const image: any = {
  type: 'image',
  label: 'Image',
  name: 'image',
};

export const category: any = {
  type: 'string',
  name: 'category',
  label: 'Category',
  isTitle: false,
  required: true,
};

export const tags: any = {
  type: 'string',
  name: 'tags',
  label: 'Tags',
  list: true,
  isTitle: false,
  required: true,
};

export const nextArticle: any = {
  type: 'string',
  name: 'nextArticle',
  label: 'Next Article Slug',
  required: false,
};
