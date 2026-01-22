import ReactDOM from "react-dom/client";
import { ReduxProvider } from "@/app/providers/redux";
import { AppRouter } from "@/app/providers/router";
import "antd/dist/reset.css";
import "@/shared/styles/globals.scss";
import { ConfigProvider } from "antd";
import { theme } from "antd";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm }}>
    <ReduxProvider>
      <AppRouter />
    </ReduxProvider>
  </ConfigProvider>,
);
