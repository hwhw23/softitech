import { BrowserRouter as Router, useRoutes } from "react-router-dom";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import Home from "@/src/pages/Home";
import GenericPage from "@/src/pages/GenericPage";
import { NAVIGATION_DATA, type NavItem } from "@/src/constants/navigation";

function AppRoutes() {
  const getAllRoutes = (items: NavItem[]): any[] => {
    let routes: any[] = [];
    items.forEach((item) => {
      routes.push({ path: item.href, element: <GenericPage /> });
      if (item.children) {
        routes = [...routes, ...getAllRoutes(item.children)];
      }
    });
    return routes;
  };

  const dynamicRoutes = getAllRoutes(NAVIGATION_DATA);

  const element = useRoutes([
    { path: "/", element: <Home /> },
    ...dynamicRoutes,
    { path: "*", element: <GenericPage /> },
  ]);

  return element;
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}
