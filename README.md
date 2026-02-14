# React & Next.js Practice Project

This project is a comprehensive learning playground designed for mastering modern web development concepts, specifically focusing on the transition from **React** to **Next.js**. It covers everything from basic components to advanced Server-Side Rendering (SSR) and global state management.

## 🚀 Project Overview

The repository consists of two main parts:
1. **React Practice**: A standard React application (Vite-based) demonstrating UI components, hooks, and Redux.
2. **Next.js Practice**: A Next.js application (App Router) showcasing Server-Side Rendering (SSR), API Routes, and SEO optimizations.

---

## 💡 Interview Q&A (React vs. Next.js)

### Q1: What is the main difference between React and Next.js?
**Answer:** React is a **JavaScript library** focused on building UI components. Next.js is a **framework** built on top of React that provides built-in solutions for routing, SEO, and server-side rendering.
- **Mental Model:** React gives you the bricks; Next.js gives you the blueprints for the whole house.

### Q2: Why would you use Next.js over plain React?
**Answer:** The primary reasons are **SEO** and **Initial Load Performance**.
- **React (CSR):** Sends an empty HTML file to the browser. The browser download JS to "build" the page. Search engines might struggle to read the content.
- **Next.js (SSR/SSG):** Pre-renders the HTML on the server. The browser gets a fully populated page instantly. Great for SEO and slow internet connections.

### Q3: What are Server Components in Next.js?
**Answer:** They are the default in Next.js App Router. They run on the server and do **not** ship JavaScript to the client. This significantly reduces the bundle size. Use `'use client'` only when you need interactivity (state, effects, event listeners).

---

## 🛠 Syntax to Remember

### 1. React Hooks (Common)
```javascript
const [count, setCount] = useState(0);

useEffect(() => {
  // Side effects (API calls, subscriptions)
  return () => { /* cleanup */ };
}, [dependency]);

const memoizedCallback = useCallback(() => { /* logic */ }, []);
```

### 2. Next.js Server-Side Fetching (No useEffect!)
```javascript
// This happens ON THE SERVER
async function MyServerComponent() {
  const data = await fetch('https://api.example.com/data').then(res => res.json());

  return <div>{data.title}</div>;
}
```

### 3. Next.js API Routes (Backend)
```javascript
// src/app/api/hello/route.js
export async function GET() {
  return Response.json({ message: "Hello World" });
}
```

---

## 🏃 How to Run Locally

### React Project
1. Navigate to the root folder: `cd react-practice`
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`

### Next.js Project
1. Navigate to the folder: `cd nextjs-practice`
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`

---

## 📦 Key Concepts Covered
- **State Management**: Redux (Classic implementation).
- **Optimization**: `useCallback`, `memo`, `useMemo`.
- **Backend API**: Next.js API Routes.
- **Rendering**: CSR (Client-Side) vs SSR (Server-Side).

---

Developed by [Gitsi](https://github.com/gitsi)
