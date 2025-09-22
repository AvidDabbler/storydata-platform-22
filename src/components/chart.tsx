import { useEffect, useState } from 'react';
import {
  Chart,
} from 'chart.js';
import { parse } from 'csv-parse/browser/esm/sync';

export type ChartProps = {
  chartTitle: string;
  file: string;
}

export type CsvRow = {
  name: string;
  label: string;
  hint: string;
  value: number;
  backgroundColor: string;
  borderWidth: number;
  borderColor: string;
};

export type MultiChartData = {
  label: string;
  csvRows: CsvRow[];
}

export const getOrCreateTooltip = (chart: any) => {
  let tooltipEl = chart.canvas.parentNode.querySelector('div');

  if (!tooltipEl) {
    tooltipEl = document.createElement('div');
    tooltipEl.style.background = 'rgba(0, 0, 0, 0.7)';
    tooltipEl.style.borderRadius = '3px';
    tooltipEl.style.color = 'white';
    tooltipEl.style.opacity = 1;
    tooltipEl.style.pointerEvents = 'none';
    tooltipEl.style.position = 'absolute';
    tooltipEl.style.transform = 'translate(-50%, 0)';
    tooltipEl.style.transition = 'all .1s ease';

    const table = document.createElement('table');
    table.style.margin = '0px';

    tooltipEl.appendChild(table);
    chart.canvas.parentNode.appendChild(tooltipEl);
  }

  return tooltipEl;
};

export const externalTooltipHandler = (context: any) => {
  // Tooltip Element
  const { chart, tooltip } = context;
  const tooltipEl = getOrCreateTooltip(chart);

  // Hide if no tooltip
  if (tooltip.opacity === 0) {
    tooltipEl.style.opacity = 0;
    return;
  }

  // Set Text
  if (tooltip.body) {
    const titleLines = tooltip.title || [];
    const bodyLines = tooltip.body.map(b => b.lines);

    const tableBody = document.createElement('tbody');
    bodyLines.forEach((body, i) => {
      const colors = tooltip.labelColors[i];

      const span = document.createElement('span');
      span.style.background = colors.backgroundColor;
      span.style.borderColor = colors.borderColor;
      span.style.borderWidth = '2px';
      span.style.marginRight = '10px';
      span.style.height = '10px';
      span.style.width = '10px';
      span.style.display = 'inline-block';

      const tr = document.createElement('tr');
      const td = document.createElement('td');
      const text = document.createTextNode(body);

      td.appendChild(span);
      td.appendChild(text);
      tr.appendChild(td);
      tableBody.appendChild(tr);
    });

    const tableRoot = tooltipEl.querySelector('table');

    // Remove old children
    while (tableRoot.firstChild) {
      tableRoot.firstChild.remove();
    }

    // Add new children
    // tableRoot.appendChild(tableHead);
    tableRoot.appendChild(tableBody);
  }

  const { offsetLeft: positionX, offsetTop: positionY } = chart.canvas;

  // Display, position, and set styles for font
  tooltipEl.style.opacity = 1;
  tooltipEl.style.left = positionX + tooltip.caretX + 'px';
  tooltipEl.style.top = positionY + tooltip.caretY + 'px';
  // tooltipEl.style.font = tooltip.options.bodyFont.string;
  tooltipEl.style.padding = tooltip.options.padding + 'px ' + tooltip.options.padding + 'px';
};



export function useCsvChartData(chartProps: ChartProps[]) {
  const [data, setData] = useState<MultiChartData[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadCsvs = async () => {
      try {
        const results: MultiChartData[] = [];
        for (let i = 0; i < chartProps.length; i++) {
          const res = await fetch(chartProps[i].file);
          const text = await res.text();

          const parsed = parse(text, {
            columns: true,
            skip_empty_lines: true,
            trim: true,
            cast: (value, context) => {
              if (context.column === 'value' || context.column === 'borderWidth') {
                return parseInt(value, 10);
              }
              return value;
            },
          });

          results.push({ label: "", csvRows: parsed });
        }
        setData(results);
        setLoading(false);
      } catch (err) {
        setError(err as Error);
        setLoading(false);
      }
    };

    loadCsvs();
  }, [loading]);

  return { data, loading, error };
}

export const createChart = (element: HTMLCanvasElement, type: string, options: any, chartData: MultiChartData[]) => {
  const datasets = chartData.map(el => {
    return {
      label: el.label,
      data: el.csvRows.map(el => el.value),
      backgroundColor: el.csvRows.map(el => el.backgroundColor),
      borderColor: el.csvRows.map(el => el.borderColor),
      borderWidth: el.csvRows.map(el => el.borderWidth)
    }
  })

  const data = {
    labels: chartData.map(el => el.csvRows.map(el => el.label))[0],
    datasets,
  }

  return new Chart(element, {
    // @ts-ignore
    type,
    options: {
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
          }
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
    data,
  });
}

export function useCsvColorData(file: string) {
  const [data, setData] = useState<{ [k: string]: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadCsvs = async () => {
      try {
        const res = await fetch(file);
        const text = await res.text();
        const parsed = parse(text, {
          columns: true,
          skip_empty_lines: true,
          trim: true,
        });

        const colors = parsed.reduce((acc, curr) => {
          return { ...acc, [curr.name]: curr.color }
        }, {})
        setData(colors)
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


