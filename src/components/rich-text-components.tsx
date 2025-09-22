import Callout from '@components/call-out.tsx';
import Quote from '@components/quote.tsx';
import TextAndImage from '@components/image-and-text.tsx';
import { BarLineChart } from '@components/chart/BarLineChart.tsx';
import { PieChart } from '@components/chart/PieChart.tsx';
import { SankeyChart } from '@components/chart/SankeyChart.tsx';
import { TreeMapChart } from './chart/TreeMapChart';

export const RichTextComponents = {
  Button: ({ node, label, ...props }) => <button {...props}>{label}</button>,
  Quote,
  TextAndImage,
  Callout,
  BarLineChart,
  TreeMapChart,
  PieChart,
  SankeyChart,
};
