import type { Collection } from 'tinacms';
import {
  buttonTemplate,
  mapSection,
  textAndImage,
  calloutTemplate,
  quoteTemplate,
  barLineChartTemplate,
  pieChartTemplate,
  sankeyChart,
  treeMapTemplate,
} from './templates';
import {
  category,
  largeImage,
  nextArticle,
  previewImage,
  publishedDate,
  tags,
  title,
  snippet,
} from './sharedFields';

export const chaptersCollection: Collection = {
  name: 'chapter',
  label: 'Chapters',
  path: 'src/content/chapters',
  format: 'mdx',
  fields: [
    title,
    publishedDate,
    snippet,
    largeImage,
    previewImage,
    category,
    tags,
    nextArticle,
    {
      type: 'rich-text',
      name: 'body',
      label: 'Body',
      isBody: true,
      templates: [
        quoteTemplate,
        mapSection,
        barLineChartTemplate,
        pieChartTemplate,
        sankeyChart,
        treeMapTemplate,
        textAndImage,
        calloutTemplate,
        buttonTemplate,
      ],
    },
  ],
};
