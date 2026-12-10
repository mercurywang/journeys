import { useEffect, useState } from "react";
import type { GeoJson, MapDataItem } from "../types/map";

interface RegionMapData {
  geoData?: GeoJson;
  mapData?: MapDataItem[];
  loading: boolean;
  error?: Error;
}

export function useRegionMapData(
  region: string,
  dataSet: string,
): RegionMapData {
  const [geoData, setGeoData] = useState<GeoJson>();
  const [mapData, setMapData] = useState<MapDataItem[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error>();

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(undefined);

    Promise.all([
      import(`../assets/map_data/${region}.json`),
      import(`../assets/${dataSet}/${region}.json`),
    ])
      .then(([geoModule, dataModule]) => {
        if (!active) return;
        setGeoData(geoModule.default as GeoJson);
        setMapData(dataModule.default as MapDataItem[]);
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setError(
          reason instanceof Error ? reason : new Error("地图数据加载失败"),
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [region, dataSet]);

  return { geoData, mapData, loading, error };
}
