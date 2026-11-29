const BASE = import.meta.env.VITE_API_URL ?? "";

export class ApiError extends Error {
  constructor(message, { fieldErrors = {}, network = false } = {}) {
    super(message);
    this.fieldErrors = fieldErrors;
    this.network = network;
  }
}

async function request(path, options) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, options);
  } catch {
    throw new ApiError("Can't reach the server. Is the backend running on port 8000?", { network: true });
  }
  if (res.ok) return res.json();

  let body = null;
  try { body = await res.json(); } catch { /* non-JSON error */ }

  if (res.status === 422 && Array.isArray(body?.detail)) {
    const fieldErrors = {};
    body.detail.forEach((d) => {
      const field = d.loc?.[d.loc.length - 1];
      if (field) fieldErrors[field] = d.msg;
    });
    throw new ApiError("Please check the highlighted fields.", { fieldErrors });
  }
  throw new ApiError("Something went wrong. Please try again.");
}

export const calculateCalories = (payload) =>
  request("/api/calories", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

export const getHealth = () => request("/api/health");

export const calculateBmi = (payload) =>
  request("/api/bmi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
