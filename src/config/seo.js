export const seo = {
  description:
    'Astroship is a starter website template for Astro built with TailwindCSS.',
  twitter: {
    creator: '@surjithctly',
    site: '@web3templates',
    card: 'summary_large_image',
  },
  openGraph: (canonicalURL, resolvedImageWithDomain) => {
    return {
      basic: {
        url: canonicalURL,
        type: 'website',
        title: `Astroship - Starter Template for Astro`,
        image: resolvedImageWithDomain,
      },
      image: {
        alt: 'Astroship Homepage Screenshot',
      },
    };
  },
};
