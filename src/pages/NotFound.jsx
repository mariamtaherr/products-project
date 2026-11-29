import { Link } from "react-router";

function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-8xl font-black tracking-tight text-indigo-600">404</p>
      <h1 className="mt-4 text-2xl font-extrabold text-gray-900">Page not found</h1>
      <p className="mt-3 max-w-md text-gray-500">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-7 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
      >
        Back to Home
      </Link>
    </section>
  );
}

export default NotFound;