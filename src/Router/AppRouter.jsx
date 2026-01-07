import { Route, Routes } from "react-router-dom";
import { lazy } from "react";
import { Suspense } from "react";
import MainLayout from "../layout/MainLayout.jsx";

const Home = lazy(() => import("../pages/Home/index.jsx"));
const Products = lazy(() => import("../pages/Products/index.jsx"));
const Blog = lazy(() => import("../pages/Blog"));
const Contacts = lazy(() => import("../pages/Contacts"));
const About = lazy(() => import("../pages/About"));
// const NotFound = lazy(() => import("../pages/NotFound"));

function AppRouter() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="about" element={<About />} />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Route>
      </Routes>
    </Suspense>
  );
}

export default AppRouter;
