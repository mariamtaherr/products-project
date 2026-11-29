import { NavLink } from "react-router";

function Navbar() {
  const getLinkClass = ({ isActive }) =>
    isActive
      ? "rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
      : "rounded-lg px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-indigo-50 hover:text-indigo-700";

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="text-xl font-extrabold tracking-tight text-gray-900">
          Shop<span className="text-indigo-600">Ease</span>
        </NavLink>

        <div className="flex items-center gap-1 sm:gap-3">
          <NavLink to="/" end className={getLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={getLinkClass}>
            Products
          </NavLink>
          <NavLink to="/about" className={getLinkClass}>
            About
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;