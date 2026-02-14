# Next.js Learning & Interview Guide

This folder contains a standalone Next.js application that mirrors the logic of our React project. Use this to compare how "The React Way" differs from "The Next.js Way".

## 🏗 Structure to Remember

| Feature | React (Standard) | Next.js (App Router) |
| :--- | :--- | :--- |
| **Entry Point** | `index.html` + `main.jsx` | `src/app/layout.js` |
| **Routing** | `react-router-dom` in `App.jsx` | File-based in `src/app/` |
| **Pages** | Components in `src/pages/` | `page.js` files in subfolders |
| **Data Fetching** | `useEffect` + `fetch` | `async` components + `fetch` |
| **API** | External Server (Express/PHP) | `src/app/api/` (Built-in) |
| **Global CSS** | Imported in `main.jsx` | `src/app/globals.css` |

---

## 🚀 How Next.js Works (The Flow)

1. **User requests a URL** (e.g., `/ssr-demo`).
2. **Server side:** Next.js matches the URL to `src/app/ssr-demo/page.js`.
3. **Execution:** Since it's a **Server Component** by default, it runs the `async` code (like fetching PokeAPI) on the server.
4. **Rendering:** The server generates the full HTML with the data already inside it.
5. **Response:** The server sends the HTML to the browser.
6. **Hydration:** The browser shows the HTML immediately, then downloads a small amount of JS to make it interactive (for "Client Components").

---

## ❓ Critical Interview Q&A

### Q: Explain the difference between 'use client' and 'use server'.
**Answer:** 
- **'use server'** is for **Server Actions** (functions that run on the server, usually for form submissions).
- **Server Components** (default) run on the server to fetch data and render HTML.
- **'use client'** marks a component that needs the browser's APIs (like `useState`, `useEffect`, or DOM events like `onClick`).

### Q: Why is Next.js better for SEO?
**Answer:** Because it provides **Pre-rendering**. In a plain React app, the initial HTML is empty until the JS runs. In Next.js, the server sends a fully populated HTML page that search engine crawlers can easily read.

### Q: What is the benefit of the 'app' directory?
**Answer:** It introduced **Server Components** by default, built-in **Layouts**, and more efficient **Streaming** (loading parts of the page as they are ready).

---

## 🛠 Transferred Components
We have copied the following from React to help you see the structural change:
- `src/components/`: Reusable UI elements.
- `src/hooks/`: Custom React hooks.
- `src/store/`: Redux logic (Note: Redux in Next.js requires specific setup for Server Components!)

---

**Remember:** In Next.js, try to keep data fetching in **Server Components** and only use `'use client'` at the "leaves" of your component tree where you need interactivity.
