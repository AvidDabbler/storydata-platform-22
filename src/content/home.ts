import { z, defineCollection } from 'astro:content';

export const homePageAstroCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    heroImg: z.string(),
    heroAlt: z.string(),
    aboutSnippet: z.string(),
    aboutParagraph: z.string(),
    favicon: z.string(),
    logo: z.string(),
    leadIn: z
      .object({
        paragraph: z.string(),
        image: z.string(),
      })
      .array(),
    aboutPage: z.object({
      h1: z.string(),
      title: z.string(),
      image: z.string(),
      imageAlt: z.string(),
      description: z.string(),
    }),
    contactPage: z.object({
      title: z.string(),
      h1: z.string(),
      image: z.string(),
      imageAlt: z.string(),
      description: z.string(),
      web3FormAccessKey: z.string(),
    })
  }),
});


