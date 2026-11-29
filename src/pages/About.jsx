function About() {
  return (
    <section className="mx-auto max-w-3xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-12">
      <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">About us</p>
      <h1 className="mt-3 text-3xl font-extrabold text-gray-900">About ShopEase</h1>
      <p className="mt-5 leading-8 text-gray-600">
        ShopEase is a small demo store built with React and React Router. It
        demonstrates nested routes, reusable components, API requests, dynamic
        product pages, and URL-based category filtering.
      </p>
    </section>
  );
}

export default About;