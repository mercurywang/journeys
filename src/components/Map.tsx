import { useCallback, useMemo, useState } from "react";
import Button from "@mui/material/Button";
import ReplyIcon from "@mui/icons-material/Reply";
import { Charts } from "./Charts";
import type { ChartOption } from "./Charts";
import { MapLoading } from "./MapLoading";
import { getCenter, getEnName, getZoom } from "../assets/name_map";
import { useRegionMapData } from "../hooks/useRegionMapData";
import type { MapClickParams, MapViewProps } from "../types/map";

const Map = ({
  url = "travel1",
  drillDown = true,
  max = 1,
  min = 0,
  light = "#F4ECF7",
  dark = "#8E44AD",
  colors,
}: MapViewProps) => {
  const [region, setRegion] = useState("Japan");
  const { geoData, mapData, loading, error } = useRegionMapData(region, url);

  const handleMapClick = useCallback(
    (params: MapClickParams) => {
      if (!drillDown) return;
      const county = getEnName(params.name);
      if (county) setRegion(county);
    },
    [drillDown],
  );

  const handleBack = useCallback(() => setRegion("Japan"), []);

  const zoom = useMemo(() => getZoom(region), [region]);
  const center = useMemo(() => getCenter(region), [region]);
  const mapColors = useMemo(
    () => colors ?? [light, dark],
    [colors, light, dark],
  );

  const options = useMemo<ChartOption>(
    () => ({
      animation: true,
      title: { sublink: "", left: "center" },
      tooltip: {
        trigger: "item",
        showDelay: 0,
        transitionDuration: 0.2,
        formatter: (hover) => {
          const name =
            typeof hover === "object" && hover && "name" in hover
              ? String(hover.name ?? "")
              : "";
          return getEnName(name) || name;
        },
      },
      visualMap: [
        {
          left: "right",
          min,
          max,
          inRange: { color: mapColors },
          calculable: true,
        },
      ],
      series: [
        {
          name: "Journeys",
          type: "map",
          roam: true,
          map: region,
          emphasis: { label: { show: true } },
          label: { show: true, fontSize: 10 },
          zoom,
          data: mapData,
          center,
        },
      ],
    }),
    [center, mapColors, mapData, max, min, region, zoom],
  );

  return (
    <div>
      <Button
        onClick={handleBack}
        variant="outlined"
        className={`mt-10 ${region !== "Japan" && drillDown ? "show" : "hide"}`}
        startIcon={<ReplyIcon />}
        color={url === "travel1" ? "secondary" : "primary"}
      >
        Back
      </Button>

      {loading ? (
        <MapLoading />
      ) : error ? (
        <p role="alert">地图数据加载失败，请稍后重试。</p>
      ) : (
        <Charts
          options={options}
          geoData={geoData}
          country={region}
          handler={handleMapClick}
        />
      )}
    </div>
  );
};

export default Map;
