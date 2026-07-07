import { apiFetch } from "./client";

interface LoginResponse {
  access_token: string;
  token_type: string;
}

export function login(email: string, password: string): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("/auth/jwt/login", {
    method: "POST",
    form: { username: email, password },
    auth: false,
  });
}

export function logout(): Promise<void> {
  return apiFetch<void>("/auth/jwt/logout", { method: "POST" });
}

interface RegisterResponse {
  id: string;
  email: string;
}

export function register(
  email: string,
  password: string,
  invite: string,
): Promise<RegisterResponse> {
  return apiFetch<RegisterResponse>("/auth/register", {
    method: "POST",
    json: { email, password, invite },
    auth: false,
  });
}

export function forgotPassword(email: string): Promise<void> {
  return apiFetch<void>("/auth/forgot-password", {
    method: "POST",
    json: { email },
    auth: false,
  });
}

export function resetPassword(token: string, password: string): Promise<void> {
  return apiFetch<void>("/auth/reset-password", {
    method: "POST",
    json: { token, password },
    auth: false,
  });
}
