const API = import.meta.env.VITE_API_URL;

export async function apiCall(url, options = {}) {
  const token = localStorage.getItem("token");
  const res = await fetch(API + url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "API Error");
  return data;
}

export { API };
