const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

type ApiOptions = RequestInit & { token?: string | null };
export async function apiRequest<T>(
  path: string,
  options: ApiOptions = {},
): Promise<T> {
  const { token, headers, ...init } = options;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      ...(init.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(payload.message || `Request failed (${response.status})`);
  return payload as T;
}
export const saveSession = (token: string, user: any) => {
  sessionStorage.setItem("lw-token", token);
  sessionStorage.setItem("lw-user", JSON.stringify(user));
  sessionStorage.setItem("lw-name", user.fullName || "Member");
  sessionStorage.setItem("lw-email", user.email || "");
  sessionStorage.setItem("lw-role", user.accountType || "Community Member");
};
export const clearSession = () => {
  ["lw-token", "lw-user", "lw-name", "lw-email", "lw-role"].forEach((k) =>
    sessionStorage.removeItem(k),
  );
};
export const getToken = () => sessionStorage.getItem("lw-token");
