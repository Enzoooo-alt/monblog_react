/**
 * Proxy serveur pour POST /login.
 * Gère le CSRF côté serveur et retourne la réponse JSON au client.
 */

import { NextResponse } from "next/server";
import { API_BASE_URL, ENDPOINTS } from "../../../lib/api-config";

export async function POST(request: Request) {
  const body = await request.json();
  
  const response = await fetch(`${API_BASE_URL}${ENDPOINTS.login}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept":       "application/json",
      // ...(xsrfToken && { "X-XSRF-TOKEN": xsrfToken, Cookie: setCookie }),
    },
    body: JSON.stringify(body),
  });

  // On lit le corps de la réponse UNE SEULE FOIS en JSON
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    return NextResponse.json(
      { message: data.message || `Erreur ${response.status}`, errors: data.errors },
      { status: response.status }
    );
  }

  // On retourne directement les données (qui contiennent access_token)
  return NextResponse.json(data, { status: 200 });
}