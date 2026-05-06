import { API_BASE_URL, ENDPOINTS } from "../lib/api-config";

export interface User {
  id: number;
  name: string;
  email: string;
  is_admin: boolean; // Renvoie true ou false selon le rôle
}

export class UserService {
  /** Méthode utilitaire pour envoyer les requêtes */
  private static async request(endpoint: string, options: RequestInit = {}) {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    const headers = new Headers(options.headers || {});
    headers.set("Content-Type", "application/json");
    headers.set("Accept", "application/json");
    if (token) headers.set("Authorization", `Bearer ${token}`);

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw { status: response.status, ...errorData };
    }
    
    if (response.status === 204) return null;
    return response.json().catch(() => null);
  }

  /** PUT /api/user — Modifier son profil (token requis) */
  static async updateUser(payload: {
    name?: string;
    email?: string;
    password?: string;
    password_confirmation?: string;
  }): Promise<void> {
    try {
      await this.request(ENDPOINTS.user, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } catch (error: unknown) {
      // Détection de l'erreur "email déjà pris" (Status HTTP 422 - Unprocessable Entity)
      if (
        error &&
        typeof error === "object" &&
        "status" in error &&
        error.status === 422 &&
        "errors" in error &&
        error.errors &&
        typeof error.errors === "object" &&
        "email" in error.errors
      ) {
        throw {
          message: "Cet e-mail est déjà utilisé.",
          errors: {
            email: ["Cet e-mail est déjà utilisé."]
          }
        };
      }
      throw error; // Rejeter toute autre erreur
    }
  }

  /** Vérifie simplement si le compte passé en paramètre est un administrateur */
  static isAdmin(user: User | null | undefined): boolean {
    if (!user) return false;
    return user.is_admin === true;
  }
}