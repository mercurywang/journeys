export interface MapDataItem {
  name: string;
  value: number;
}

export interface GeoJsonFeature {
  type: "Feature";
  properties: {
    name?: string;
    [key: string]: unknown;
  };
  geometry:
    | { type: "Point"; coordinates: number[] }
    | { type: "MultiPoint"; coordinates: number[][] }
    | { type: "Polygon"; coordinates: number[][][] }
    | { type: "MultiPolygon"; coordinates: number[][][][] };
}

export interface GeoJson {
  type: "FeatureCollection";
  features: GeoJsonFeature[];
}

export interface MapClickParams {
  name: string;
}

export interface MapViewProps {
  url?: string;
  drillDown?: boolean;
  max?: number;
  min?: number;
  light?: string;
  dark?: string;
  colors?: string[];
}
