import { useEffect, useRef, useState } from 'react';
import {
  Chart,
  LinearScale,
  Tooltip,
  LineElement,
} from 'chart.js';
import { TreemapController, TreemapElement } from 'chartjs-chart-treemap';
import { externalTooltipHandler, useCsvChartData, type ChartProps, type MultiChartData } from '../chart';

const createTreeChart = (
  element: HTMLCanvasElement,
  options: any,
  chartData: MultiChartData
): Chart => {
  const tree = chartData.csvRows.map(row => ({
    label: row.label,
    value: row.value,
    hint: row.hint,
    backgroundColor: row.backgroundColor,
    borderColor: row.borderColor,
    borderWidth: row.borderWidth,
  }));

  return new Chart(element, {
    type: "treemap",
    data: {
      datasets: [
        {
          label: chartData.label,
          tree,
          key: "value",
          // @ts-ignore
          backgroundColor: (ctx) => ctx.raw._data.backgroundColor,
          // @ts-ignore
          borderColor: (ctx) => ctx.raw._data.borderColor || "#000",
          // @ts-ignore
          borderWidth: (ctx) => ctx.raw._data.borderWidth ?? 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        datalabels: {
          anchor: 'end',
          align: 'start',
          color: '#000',
          font: {
            size: "18px"
          },
          formatter: (_value, context) => {
            const index = context.dataIndex;
            return context.chart.data.labels?.[index] ?? '';
          },
        },
        tooltip: {
          enabled: false,
          position: 'nearest',
          external: externalTooltipHandler
        },
      },
      ...options,
    },
  });
};
export const TreeMapChart = ({ chartProps }: { chartProps: ChartProps }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null); // source of truth for cleanup
  const csvData = useCsvChartData([chartProps]);

  useEffect(() => {
    Chart.register(
      TreemapElement,
      TreemapController,
      LinearScale,
      LineElement
    );
  }, []); // run once

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !csvData.data) return;

    // destroy old chart before creating a new one
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    chartRef.current = createTreeChart(canvas, {}, csvData.data[0]);

  }, [csvData.loading]);

  return (
    <div className="w-full h-[200px] relative">
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full"
      />
    </div>
  );
};

