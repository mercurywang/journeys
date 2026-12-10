import { lazy, Suspense, useCallback, useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import SavingsTwoToneIcon from "@mui/icons-material/SavingsTwoTone";
import MapTwoToneIcon from "@mui/icons-material/MapTwoTone";
import SupervisorAccountTwoToneIcon from "@mui/icons-material/SupervisorAccountTwoTone";
import AppBar from "@mui/material/AppBar";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import type { MapViewProps } from "../types/map";
import { MapLoading } from "./MapLoading";

const Map = lazy(() => import("./Map"));

interface TabItem {
  label: string;
  icon: ReactElement;
  mapProps: MapViewProps;
}

const items: TabItem[] = [
  {
    label: "Travel1",
    mapProps: { url: "travel1" },
    icon: <SavingsTwoToneIcon color="secondary" />,
  },
  {
    label: "Travel2",
    mapProps: { url: "travel2", light: "#EAF2F8", dark: "#3498DB" },
    icon: <SavingsTwoToneIcon color="primary" />,
  },
  {
    label: "Region",
    mapProps: {
      url: "region",
      min: 1,
      max: 10,
      drillDown: false,
      colors: [
        "lightskyblue",
        "#90EE90",
        "yellow",
        "#FFA500",
        "pink",
        "#DDA0DD",
        "orangered",
      ],
    },
    icon: <MapTwoToneIcon color="success" />,
  },
  {
    label: "Population",
    mapProps: {
      url: "population",
      min: 566000,
      max: 13960000,
      drillDown: false,
      light: "rgba(222, 49, 99, 0.1)",
      dark: "rgb(222, 49, 99)",
    },
    icon: <SupervisorAccountTwoToneIcon color="error" />,
  },
];

const MapList = () => {
  const [activeTab, setActiveTab] = useState(0);

  const handleChange = useCallback(
    (_event: SyntheticEvent, nextTab: number) => {
      setActiveTab(nextTab);
    },
    [],
  );

  const activeItem = items[activeTab];

  return (
    <>
      <AppBar position="sticky" className="bg-white">
        <Tabs
          value={activeTab}
          onChange={handleChange}
          centered
          indicatorColor="secondary"
          textColor="secondary"
          aria-label="地图数据类型"
        >
          {items.map((item, index) => (
            <Tab
              value={index}
              key={item.label}
              icon={item.icon}
              aria-label={item.label}
              className="button-width"
            />
          ))}
        </Tabs>
      </AppBar>
      {activeItem ? (
        <Suspense fallback={<MapLoading />}>
          <Map {...activeItem.mapProps} />
        </Suspense>
      ) : null}
    </>
  );
};

export default MapList;
