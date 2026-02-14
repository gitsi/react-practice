import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
      <div className="max-w-3xl w-full text-center">
        <h1 className="text-5xl font-extrabold mb-4 text-blue-600">Next.js Practice</h1>
        <p className="text-xl text-gray-600 mb-12">
          Welcome to your Next.js learning playground! This project is a sibling to your React practice folder,
          designed to show what makes Next.js unique.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link
            href="/ssr-demo"
            className="p-6 bg-white rounded-xl shadow-lg border border-gray-200 hover:border-blue-500 transition-all text-left group"
          >
            <h2 className="text-2xl font-bold mb-2 group-hover:text-blue-500">🚀 Server-Side Rendering</h2>
            <p className="text-gray-600">See how we can fetch data on the server with zero client-side JavaScript for fetching.</p>
          </Link>

          <Link
            href="/api/hello"
            className="p-6 bg-white rounded-xl shadow-lg border border-gray-200 hover:border-blue-500 transition-all text-left group"
          >
            <h2 className="text-2xl font-bold mb-2 group-hover:text-blue-500">🛠 API Routes</h2>
            <p className="text-gray-600">Explore the built-in Node.js server and backend capabilities.</p>
          </Link>
        </div>

        <div className="mt-16 p-8 bg-blue-100 rounded-2xl text-left border border-blue-200">
          <h3 className="text-xl font-bold text-blue-800 mb-3">Interview Tip:</h3>
          <p className="text-blue-900">
            When asked what differs, remember: <strong>Next.js is a framework, React is a library.</strong>
            Next.js gives you routing, SEO optimizations, and backend APIs out of the box.
          </p>
        </div>
      </div>
    </main>
  );
}
