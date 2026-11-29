# ShopEase - React Router Project

A simple products store built with Vite, React, React Router, Tailwind CSS, and Fake Store API.

## Features

- Vite + React setup
- Routing with `createBrowserRouter` and `RouterProvider`
- Shared layout with `Navbar` and `Outlet`
- `NavLink` navigation for Home, Products, and About
- Products fetched from Fake Store API
- Reusable product cards with stable React keys
- Dynamic product details route: `/products/:id`
- Product ID read with `useParams`
- Back navigation with `navigate(-1)`
- Category filter stored in the URL with `useSearchParams`
- 404 page for unknown paths

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## API

- All products: https://fakestoreapi.com/products
- Single product: https://fakestoreapi.com/products/1

## Main routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/products` | Products |
| `/products/:id` | Product details |
| `/about` | About |
| Any unknown path | 404 Not Found |