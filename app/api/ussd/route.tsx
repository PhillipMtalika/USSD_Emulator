import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json(); // Read the incoming request body

        // Send the data to the backend
        const backendResponse = await fetch("http://192.168.98.93/ussd/app/ussd_router.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });

        if (!backendResponse.ok) {
            throw new Error(`Backend error: ${backendResponse.statusText}`);
        }

        const data = await backendResponse.json(); // Parse the response from the backend

        return NextResponse.json(data); // Return the backend response to the client
    } catch (error) {
        console.error("Error in API route:", error);
        return NextResponse.json({ error: "Failed to connect to the backend" }, { status: 500 });
    }
}
