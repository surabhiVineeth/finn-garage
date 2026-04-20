import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import MyCar from "./pages/MyCar";
import Browse from "./pages/Browse";
import CarDetail from "./pages/CarDetail";
import Swap from "./pages/Swap";
import ConditionScan from "./pages/ConditionScan";
import CarbonPassport from "./pages/CarbonPassport";
import { useApplyTheme } from "./store/useTheme";

export default function App() {
  useApplyTheme();
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<MyCar />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/car/:id" element={<CarDetail />} />
          <Route path="/swap" element={<Swap />} />
          <Route path="/condition" element={<ConditionScan />} />
          <Route path="/passport" element={<CarbonPassport />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
