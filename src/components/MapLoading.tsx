import CircularProgress from "@mui/material/CircularProgress";

export function MapLoading() {
  return (
    <div
      role="status"
      aria-label="加载地图"
      style={{ display: "flex", justifyContent: "center", padding: "2rem" }}
    >
      <CircularProgress />
    </div>
  );
}
