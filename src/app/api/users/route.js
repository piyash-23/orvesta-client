export async function GET() {
  try {
    const backendUrl = `${process.env.SERVER_URL}/api/users`;

    const res = await fetch(backendUrl, {
      cache: "no-store",
    });

    const text = await res.text();

    console.log("Express Status:", res.status);
    console.log("Express Response:", text);

    if (!res.ok) {
      return Response.json(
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
      },
    });
  } catch (error) {
    console.error("Next API Error:", error);

    return Response.json(
      {
        message: error.message,
      },
      { status: 500 },
    );
  }
}
