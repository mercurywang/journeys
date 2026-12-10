import { memo, useEffect, useRef } from "react";
import * as echarts from "echarts/core";
import { MapChart } from "echarts/charts";
import {
  TitleComponent,
  TooltipComponent,
  VisualMapComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import type { ComposeOption, EChartsType } from "echarts/core";
import type { MapSeriesOption } from "echarts/charts";
import type {
  TitleComponentOption,
  TooltipComponentOption,
  VisualMapComponentOption,
} from "echarts/components";
import type { GeoJson, MapClickParams } from "../types/map";

echarts.use([
  MapChart,
  TitleComponent,
  TooltipComponent,
  VisualMapComponent,
  CanvasRenderer,
]);

export type ChartOption = ComposeOption<
  | MapSeriesOption
  | TitleComponentOption
  | TooltipComponentOption
  | VisualMapComponentOption
>;

interface ChartProps {
  options: ChartOption;
  geoData?: GeoJson;
  country: string;
  handler: (params: MapClickParams) => void;
}

function ChartsComponent({ options, geoData, country, handler }: ChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<EChartsType | null>(null);

  useEffect(() => {
    const chartElement = chartRef.current;
    if (!chartElement || !geoData) return;

    const chart = echarts.init(chartElement);
    chartInstanceRef.current = chart;

    echarts.registerMap(
      country,
      geoData as Parameters<typeof echarts.registerMap>[1],
    );
    chart.setOption(options, true);
    chart.on("click", handler);

    const resizeObserver = new ResizeObserver(() => chart.resize());
    resizeObserver.observe(chartElement);

    return () => {
      resizeObserver.disconnect();
      chart.off("click", handler);
      chart.dispose();
      chartInstanceRef.current = null;
    };
  }, [options, geoData, country, handler]);

  return <div ref={chartRef} style={{ height: "88vh", width: "100%" }} />;
}

export const Charts = memo(ChartsComponent);
