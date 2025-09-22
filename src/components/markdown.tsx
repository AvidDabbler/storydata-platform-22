'use client'
import React, { useEffect, useState } from 'react';
import { MDXProvider } from '@mdx-js/react';
import * as runtime from 'react/jsx-runtime';
import { evaluate } from '@mdx-js/mdx';

interface MDXRendererProps {
  markdown: string;
  components?: Record<string, React.ElementType>;
  className?: string;
}

const MDXRenderer: React.FC<MDXRendererProps> = async ({
  markdown,
  components,
  className = 'prose grid gap-3 max-w-none',
}) => {
  const mdxContent = await evaluate(markdown, {
    ...runtime,
  });

  // Render evaluated component instead of returning it as string
  const MDXComponent = mdxContent.default;
  return (
    <MDXProvider components={components}>
      <div className={className}>
        <MDXComponent components={components} />
      </div>
    </MDXProvider>
  );
};

export default MDXRenderer;
