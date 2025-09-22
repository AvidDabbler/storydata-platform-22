
import { useEffect, useRef } from 'react';
import {
  Chart,
  Tooltip,
  ArcElement,
  PieController,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { useCsvChartData, type ChartProps, createChart } from '@components/chart';



export const PieChart = ({
  chartProps,
}: {
  chartProps: ChartProps
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null); // source of truth for cleanup
  const csvData = useCsvChartData([chartProps]);

  useEffect(() => {
    Chart.register(
      PieController,
      Tooltip,
      ArcElement,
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

    chartRef.current = createChart(canvasRef.current, "pie", {}, csvData.data)

  }, [csvData.loading]);

  return <div className="w-full h-[500px] relative">
    <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full"></canvas>
  </div>
};
