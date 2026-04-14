import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

const HomePage = lazy(() => import("@/pages/home/HomePage"));

export function AppRouter(): JSX.Element {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="p-20">Загрузка…</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
