import Link from 'next/link';

async function getPosts() {
    // Simulate a slow network connection to see the loading state
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
    if (!res.ok) throw new Error('Failed to fetch data');
    const posts = await res.json();
    return posts;
}

export default async function SSRDemo() {
    const posts = await getPosts();

    return (
        <main className="flex min-h-screen flex-col items-center p-24 bg-gray-50 text-gray-800">
            <div className="max-w-4xl w-full">
                <Link href="/" className="text-blue-600 hover:underline mb-8 inline-block">← Back Home</Link>
                <h1 className="text-4xl font-extrabold mb-4 text-blue-600">Server-Side Rendering (SSR) Demo</h1>
                <p className="text-lg text-gray-600 mb-12">
                    This page fetches data <strong>on the server</strong>. Open the Network tab in DevTools—you'll see that the HTML arrives fully populated with data, and there's no client-side `fetch` call for this content!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {posts.map((post) => (
                        <div key={post.id} className="p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                            <h2 className="text-xl font-bold mb-3 text-blue-800 capitalize">{post.title}</h2>
                            <p className="text-gray-600 line-clamp-3">{post.body}</p>
                            <div className="mt-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                Server-Fetched Content
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 p-8 bg-green-50 rounded-2xl border border-green-100">
                    <h3 className="text-xl font-bold text-green-800 mb-3">Why SSR for Interviews?</h3>
                    <ul className="list-disc list-inside space-y-2 text-green-900">
                        <li><strong>SEO:</strong> Search engines can easily crawl content since it's in the initial HTML.</li>
                        <li><strong>Performance:</strong> Faster "First Contentful Paint" (FCP) because the browser doesn't wait for JS to fetch data.</li>
                        <li><strong>Security:</strong> API keys and secrets stay on the server.</li>
                    </ul>
                </div>
            </div>
        </main>
    );
}
