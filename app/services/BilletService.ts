import type { Billet, BilletDetail, Categorie, CurrentUser } from "../types";
import { API_BASE_URL, ENDPOINTS, PROXY_ENDPOINTS } from "../lib/api-config";
import { getAuthToken, TOKEN_KEY } from "../lib/auth";

export class BilletService {

  // -------------------------------------------------------------------------
  // Helpers privés
  // -------------------------------------------------------------------------

  private static async request(
    path: string,
    options: RequestInit & { auth?: boolean } = {}
  ): Promise<Response> {
    const { auth, ...fetchOptions } = options;

    const headers: Record<string, string> = {
      Accept: "application/json",
      ...(fetchOptions.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers as Record<string, string>),
    };

    if (auth) {
      const token = getAuthToken();
      if (token) headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...fetchOptions,
      headers,
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.message ?? `Erreur API ${res.status}`);
    }
    return res;
  }

  // -------------------------------------------------------------------------
  // Billets
  // -------------------------------------------------------------------------

  static async fetchBillets(): Promise<Billet[]> {
    const res = await this.request(ENDPOINTS.billets, { cache: "no-store" });
    const json = await res.json();
    const data = json.data || json;
    if (!Array.isArray(data)) throw new Error("Réponse API invalide");
    return data as Billet[];
  }

  static async fetchBilletDetail(id: string): Promise<BilletDetail> {
    const res = await this.request(ENDPOINTS.billetDetail(id), {
      auth: true,
      cache: "no-store",
    });
    const json = await res.json();
    return json.data || json;
  }

  /** DELETE /api/billets/{id} — Supprimer un billet (admin requis) */
  static async deleteBillet(id: string | number): Promise<void> {
    await this.request(ENDPOINTS.billetDetail(id), {
      method: "DELETE",
      auth: true,
    });
  }

  /** PUT /api/billets/{id} — Modifier un billet (admin requis) */
  static async updateBillet(
    id: string | number,
    payload: { BIL_TITRE?: string; BIL_CONTENU?: string; categories?: number[] }
  ): Promise<void> {
    await this.request(ENDPOINTS.billetDetail(id), {
      method: "PUT",
      auth: true,
      body: JSON.stringify(payload),
    });
  }

  // -------------------------------------------------------------------------
  // Catégories
  // -------------------------------------------------------------------------

  /** GET /categories — liste toutes les catégories. Pas d'authentification requise. */
  static async fetchCategories(): Promise<Categorie[]> {
    const res = await this.request(ENDPOINTS.categories, { cache: "no-store" });
    const json = await res.json();
    const data = json.data || json;
    if (!Array.isArray(data)) throw new Error("Réponse API invalide");
    return data as Categorie[];
  }

  /** POST /categories — créer une catégorie (admin requis) */
  static async createCategorie(nom: string): Promise<Categorie> {
    const res = await this.request(ENDPOINTS.categories, {
      method: "POST",
      auth: true,
      body: JSON.stringify({ CAT_NOM: nom }),
    });
    const json = await res.json();
    return json.categorie || json;
  }

  /** PUT /categories/{id} — modifier une catégorie (admin requis) */
  static async updateCategorie(id: string | number, nom: string): Promise<void> {
    await this.request(ENDPOINTS.categorieDetail(id), {
      method: "PUT",
      auth: true,
      body: JSON.stringify({ CAT_NOM: nom }),
    });
  }

  /** DELETE /categories/{id} — supprimer une catégorie (admin requis) */
  static async deleteCategorie(id: string | number): Promise<void> {
    await this.request(ENDPOINTS.categorieDetail(id), {
      method: "DELETE",
      auth: true,
    });
  }

  // -------------------------------------------------------------------------
  // Utilisateur
  // -------------------------------------------------------------------------

  static async fetchCurrentUser(): Promise<CurrentUser> {
    const res = await this.request(ENDPOINTS.user, { auth: true, cache: "no-store" });
    const json = await res.json();
    return json.data || json;
  }

  static async updateUser(data: { name: string; email: string; password?: string; password_confirmation?: string }): Promise<void> {
    const res = await this.request(ENDPOINTS.user, {
      method: "PUT",
      auth: true,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || "Erreur lors de la mise à jour du profil.");
    }
  }

  // -------------------------------------------------------------------------
  // Commentaires
  // -------------------------------------------------------------------------

  static async postCommentaire(payload: {
    contenu: string;
    billet_id: string | number;
  }): Promise<void> {
    await this.request(ENDPOINTS.commentaires, {
      method: "POST",
      auth: true,
      body: JSON.stringify({
        billet_id: payload.billet_id,
        COM_CONTENU: payload.contenu,
      }),
    });
  }

  static async deleteCommentaire(id: string | number): Promise<void> {
    await this.request(ENDPOINTS.commentaireDetail(id), {
      method: "DELETE",
      auth: true,
    });
  }

  // -------------------------------------------------------------------------
  // Auth
  // -------------------------------------------------------------------------

  static isAdmin(user: CurrentUser | null | undefined): boolean {
    if (!user) return false;
    return user.is_admin === true;
  }

  static async login(email: string, password: string): Promise<void> {
    const res = await fetch(PROXY_ENDPOINTS.login, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.message ?? `Erreur ${res.status}`);
    }
    const data = await res.json();
    if (!data.access_token) throw new Error("Connexion échouée — token absent de la réponse.");
    localStorage.setItem(TOKEN_KEY, data.access_token);
  }

  static logout(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  static async register(name: string, email: string, password: string): Promise<void> {
    const res = await fetch(PROXY_ENDPOINTS.register, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        password,
        password_confirmation: password,
      }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.message ?? `Erreur ${res.status}`);
    }
  }
}