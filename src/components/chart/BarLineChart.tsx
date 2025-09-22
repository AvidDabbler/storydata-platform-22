import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  LineElement,
  LineController,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { createChart, useCsvChartData, type ChartProps } from "../chart"
import { useEffect, useRef } from 'react';

export const BarLineChart = ({
  type,
  chartProps,
}: {
  type: string;
  chartProps: ChartProps[];
}) => {

  const chartRef = useRef<Chart | null>(null); // source of truth for cleanup
  const csvData = useCsvChartData(chartProps)
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    Chart.register(
      BarController,
      BarElement,
      CategoryScale,
      LinearScale,
      LineElement,
      LineController,
      Tooltip,
      ChartDataLabels,
    );
  }, [])


  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !csvData.data || !canvasRef.current) return;

    // destroy old chart before creating a new one
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    chartRef.current = createChart(canvasRef.current, type, {}, csvData.data)

  }, [csvData.loading]);

  return (
    <div className="w-full h-[200px] relative">
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full"></canvas>
    </div>
  )
}


