import type { Collection } from 'tinacms';
import { barLineChartTemplate, buttonTemplate, pieChartTemplate, sankeyChart, treeMapTemplate } from './templates';

export const homeCollection: Collection = {
  name: 'home',
  label: 'Home',
  path: 'src/content/home',
  format: 'mdx',
  fields: [
    {
      type: 'image',
      name: 'heroImg',
      label: 'Hero Image',
      required: true,
    },
    {
      type: 'string',
      name: 'heroAlt',
      label: 'Hero Description',
      required: true,
    },
    {
      type: 'image',
      name: 'logo',
      label: 'Logo',
      required: true,
    },
    {
      type: 'string',
      name: 'title',
      label: 'Title',
      isTitle: true,
      required: true,
    },
    {
      type: 'string',
      name: 'aboutSnippet',
      label: 'About Snippet',
      required: true,
    },
    {
      type: 'image',
      name: 'favicon',
      label: 'Favicon',
      required: true,
    },
    {
      type: 'rich-text',
      name: 'aboutParagraph',
      label: 'About Paragraph',
      required: true,
      templates: [
        barLineChartTemplate,
        pieChartTemplate,
        sankeyChart,
        treeMapTemplate,
        buttonTemplate
      ],
    },
    {
      type: 'object',
      name: 'leadIn',
      label: 'Lead in',
      required: false,
      list: true,
      fields: [
        {
          type: 'image',
          label: 'image',
          name: 'image',
          required: false,
        },
        {
          type: 'rich-text',
          label: 'paragraph',
          name: 'paragraph',
          required: true,
          templates: [
            barLineChartTemplate,
            pieChartTemplate,
            sankeyChart,
            treeMapTemplate,
            buttonTemplate
          ]
        },
      ],
    },
    {
      type: 'image',
      name: 'image',
      label: 'Image',
      required: true,
    },
    {
      type: "object",
      name: "aboutPage",
      label: "About Page",
      required: true,
      fields: [
        {
          name: "image",
          label: "image",
          type: "image",
          required: false,
        },
        {
          name: "imageAlt",
          type: "string",
          label: "Image Description",
          required: false,
        },
        {
          name: "title",
          type: "string",
          label: "Title",
          required: true,
        },
        {
          name: "h1",
          type: "string",
          label: "About Page Heading",
          required: true,
        },
        {
          name: "description",
          label: "About Page Description",
          type: "string",
          required: true,
          ui: {
            component: "textarea",
          },
        },
      ]
    },
    {
      type: "object",
      name: "contactPage",
      label: "Contact Page",
      required: true,
      fields: [
        {
          name: "image",
          label: "image",
          type: "image",
          required: false,
        },
        {
          name: "imageAlt",
          type: "string",
          label: "Image Description",
          required: false,
        },
        {
          name: "title",
          type: "string",
          label: "Title",
          required: true,
        },
        {
          name: "h1",
          label: "Contact Page Heading",
          type: "string",
          required: true,
        },
        {
          name: "description",
          type: "string",
          label: "Contact Page Description",
          required: true,
          ui: {
            component: "textarea",
          },
        },
        {
          name: "web3FormAccessKey",
          label: "Web3 Form Access Key",
          type: "string",
          required: true,
        },
      ]
    }
  ],
}
