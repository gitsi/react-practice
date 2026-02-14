export async function GET() {
    return Response.json({
        message: "Hello from the Next.js API Route!",
        explanation: "In Next.js, you can build your backend APIs directly in the app/api folder. These run on the server (Node.js environment).",
        useCase: "Use this to handle form submissions, tokens, or interacting with a database without exposing secrets to the frontend."
    });
}
