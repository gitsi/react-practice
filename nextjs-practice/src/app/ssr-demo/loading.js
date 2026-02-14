export default function Loading() {
    return (
        <main className="flex min-h-screen flex-col items-center p-24 bg-gray-50">
            <div className="max-w-4xl w-full">
                <div className="h-10 w-64 bg-gray-200 animate-pulse rounded mb-4"></div>
                <div className="h-6 w-96 bg-gray-200 animate-pulse rounded mb-12"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="p-6 bg-white rounded-xl shadow-md border border-gray-100">
                            <div className="h-6 w-3/4 bg-gray-200 animate-pulse rounded mb-3"></div>
                            <div className="h-4 w-full bg-gray-100 animate-pulse rounded mb-2"></div>
                            <div className="h-4 w-5/6 bg-gray-100 animate-pulse rounded"></div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
