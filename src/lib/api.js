export const API_URL = process.env.NEXT_PUBLIC_SERVER_URL || "";

console.log("BACKEND URL:", API_URL);

export async function apiFetch(path, options = {}) {
  if (!API_URL) {
    throw new Error("Backend API URL is not configured");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
  });

  const contentType = response.headers.get("content-type") || "";
  const text = await response.text();

  let data;

  if (contentType.includes("application/json")) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("Backend returned invalid JSON");
    }
  } else {
    console.error("Non-JSON API response:", {
      status: response.status,
      contentType,
      body: text.slice(0, 500),
    });

    throw new Error(
      `Backend returned non-JSON response (${response.status}). Check API URL and server logs.`,
    );
  }

  if (!response.ok) {
    throw new Error(data.message || "API request failed");
  }

  return data;
}
