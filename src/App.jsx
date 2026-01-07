import { Routes, Route } from "react-router-dom";
import AppRouter from "./Router/AppRouter";


export default function App() {
  return (
    <Routes>
      <Route path="/*" element={<AppRouter />} />
    </Routes>
  );
}
