import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

function MainLayout() {
  return (
    <div className="min-h-screen bg-pink-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="mt-12 border-t border-pink-100 bg-white py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ShopEase. Built with React.
      </footer>
    </div>
  );
}

export default MainLayout;
