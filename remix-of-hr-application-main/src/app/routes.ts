import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Dashboard } from "./components/Dashboard";
import { AddAsset } from "./components/AddAsset";
import { AssignAsset } from "./components/AssignAsset";
import { AssetList } from "./components/AssetList";
import { AssetHistory } from "./components/AssetHistory";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "add-asset", Component: AddAsset },
      { path: "assign-asset", Component: AssignAsset },
      { path: "asset-list", Component: AssetList },
      { path: "asset-history", Component: AssetHistory },
    ],
  },
]);
