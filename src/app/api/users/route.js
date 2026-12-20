import { NextResponse } from "next/server";

export async function GET() {
  try {
    const backendUrl = process.env.SERVER_URL;

    if (!backendUrl) {
      throw new Error("SERVER_URL is missing");
    }

    const res = await fetch(`${backendUrl}/api/users`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    const text = await res.text();

    console.log("Express Status:", res.status);

    if (!res.ok) {
      console.error("Express API Error:", text);

      return NextResponse.json(
        {
          message: "Express API Error",
          details: text,
        },
        { status: res.status },
      );
    }

    return new Response(text, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Next API Error:", error);

    return NextResponse.json(
      {
        message: "Failed to connect to backend",
      },
      { status: 500 },
    );
  }
}
