import { parse } from 'csv-parse/browser/esm/sync';
import { useEffect, useRef, useState } from 'react';
import {
  Chart,
  LinearScale,
  Tooltip,
} from 'chart.js';
import {
  Flow,
  SankeyController,
} from "chartjs-chart-sankey"
import { externalTooltipHandler, useCsvColorData, type ChartProps } from '@components/chart';

export type SankeyCsvRow = {
  label: string;
  from: string;
  to: string;
  value: number;
  toColor: string;
  fromColor: string;
  borderWidth: number;
  borderColor: string;
  rank: number;
};

export type SankeyChartData = {
  label: string;
  csvRows: SankeyCsvRow[];
}

export function useCsvSankeyData(chartProps: ChartProps) {
  const [data, setData] = useState<SankeyChartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadCsvs = async () => {
      try {
        const res = await fetch(chartProps.file);
        const text = await res.text();
        const parsed = parse(text, {
          columns: true,
          skip_empty_lines: true,
          trim: true,
          cast: (value, context) => {
            if (context.column === 'rank' || context.column === 'value' || context.column === 'borderWidth') {
              return parseInt(value, 10);
            }
            return value;
          },
        });

        setData({ label: "", csvRows: parsed })
        setLoading(false);
      } catch (err) {
        setError(err as Error);
        setLoading(false);
      };
    };

    loadCsvs();
  }, [loading]);

  return { data, loading, error };
}


export const createSankeyChart = (
  element: HTMLCanvasElement,
  options: any,
  chartData: SankeyChartData,
  colors: { [k: string]: string },
) => {
  const datasets = chartData.csvRows.map((el) => {
    return {
      label: el.label,
      flow: el.value,
      from: el.from,
      to: el.to,
      borderColor: el.borderColor,
      borderWidth: el.borderWidth,
      rank: el.rank,
    }
  })

  const data = {
    labels: chartData.csvRows.map(el => el.label)[0],
    datasets,
  }

  let priority: { [k: string]: number } = {};
  for (const curr of data.datasets) {
    priority = {
      ...priority,
      [curr.from]: curr.rank
    }
  }

  return new Chart(element, {
    // @ts-ignore
    type: 'sankey',
    options: {
      color: "black",
      font: {
        size: "14px",
        family: "Arial"
      },
      plugins: {
        datalabels: {
          display: false
        },
        legend: {
          display: false,
        },
        tooltip: {
          enabled: false,
          position: 'nearest',
          external: externalTooltipHandler
        },
      },
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        yAxis: {
          display: false,
        },
        xAxis: {
          display: false,
        },
      },
      ...options,
    },
    data: {
      datasets: [{
        label: 'My sankey',
        data: data.datasets,
        colorFrom: (c) => {
          // @ts-ignore
          return colors[c.raw.from] || "blue"
        },
        colorTo: (c) => {
          // @ts-ignore
          return colors[c.raw.to] || "blue"
        },
        // hoverColorFrom: (c) => getHover(c.dataset.data[c.dataIndex].from),
        // hoverColorTo: (c) => getHover(c.dataset.data[c.dataIndex].to),
        colorMode: 'gradient', // or 'from' or 'to'
        // @ts-ignore
        alpha: 0.8,
        /* optional labels */
        // labels: {
        //   a: 'Label A',
        //   b: 'Label B',
        //   c: 'Label C',
        //   d: 'Label D'
        // },
        /* Priority ranking veritcal aligns*/
        priority,
        /* optional column overrides */
        size: 'max', // or 'min' if flow overlap is preferred
      }],
    },
  });
}


export const SankeyChart = ({ chartProps, colorsFile }: { chartProps: ChartProps, colorsFile: string }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);
  const [isRegistered, setIsRegistered] = useState(false)
  const colors = useCsvColorData(colorsFile)
  const csvData = useCsvSankeyData(chartProps)

  useEffect(() => {
    Chart.register(
      Tooltip,
      Flow,
      SankeyController,
      LinearScale
    );
    setIsRegistered(true);
  }, [])

  useEffect(() => {
    if (!isRegistered || csvData.loading || !canvasRef.current || !csvData.data || colors.loading) return;
    // @ts-ignore
    createSankeyChart(canvasRef.current, {}, csvData.data, colors.data)
  }, [csvData.loading, isRegistered, canvasRef, colors.loading]);

  return <div className="w-full h-[500px] relative">
    <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full"></canvas>
  </div>
};

