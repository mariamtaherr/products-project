import { Link } from "react-router";

function Home() {
  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 px-6 py-16 text-white sm:px-12 lg:py-24">
      <div className="max-w-2xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-indigo-200">
          Welcome to ShopEase
        </p>

        <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
          Find something you will love.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-indigo-100">
          Explore a collection of products, check their details, and filter by
          category in one simple shopping experience.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 font-bold text-indigo-700 transition hover:bg-indigo-50"
        >
          Explore Products
        </Link>
      </div>
    </section>
  );
}

export default Home;