import { BrowserRouter, Routes, Route } from "react-router-dom";
import { VehiclesPage } from "@/pages/VehiclesPage";

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<VehiclesPage />} />
    </Routes>
  </BrowserRouter>
);
