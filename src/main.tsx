import ReactDOM from "react-dom/client";
import { StrictMode } from "react";
import { ReduxProvider } from "@/app/providers/redux";
import { AppRouter } from "@/app/providers/router";
import "antd/dist/reset.css";
import "@/shared/styles/globals.scss";
import { CustomConfigProvider } from "@/app/providers/config";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CustomConfigProvider>
      <ReduxProvider>
        <AppRouter />
      </ReduxProvider>
    </CustomConfigProvider>
  </StrictMode>,
);
