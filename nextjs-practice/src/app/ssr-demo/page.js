import Link from 'next/link';

async function getPokemons() {
    const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10');
    // In Next.js, this fetch is automatically cached or handled based on component type.
    // By default, this is a Server Component, so it fetches on the server!
    return res.json();
}

export default async function SSRDemo() {
    const data = await getPokemons();

    return (
        <div className="p-8 font-sans">
            <Link href="/" className="text-blue-500 hover:underline mb-4 inline-block">← Back Home</Link>
            <h1 className="text-3xl font-bold mb-6">Server-Side Rendering (SSR) Demo</h1>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
                <p className="font-bold">How it works:</p>
                <p>This page fetched data from <code>pokeapi.co</code> <strong>on the server</strong>.</p>
                <ul className="list-disc ml-6 mt-2">
                    <li>No <code>useEffect</code> or <code>useState</code> was used for loading.</li>
                    <li>The browser received the fully rendered HTML with this data already included.</li>
                    <li>This is great for SEO and performance because the client doesn't have to wait for separate API calls.</li>
                </ul>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {data.results.map((pokemon, index) => (
                    <div key={pokemon.name} className="p-4 border rounded shadow hover:bg-gray-50 capitalize">
                        {index + 1}. {pokemon.name}
                    </div>
                ))}
            </div>
        </div>
    );
}
