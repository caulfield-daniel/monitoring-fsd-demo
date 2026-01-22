import { BrowserRouter, Routes, Route } from "react-router-dom";
import { VehiclesPage } from "@/pages/VehiclesPage";
import { StrictMode } from "react";

export const AppRouter = () => (
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<VehiclesPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
