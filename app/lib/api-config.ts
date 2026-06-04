export const API_BASE_URL = typeof window !== "undefined" 
  ? "/api-backend" 
  : "https://enzobourgin.fr/b2lp/api";
 
export const APP_BASE_URL = "https://enzobourgin.fr/b2lp/";
 
export const ENDPOINTS = {
  billets:              "/billets",
  billetDetail:         (id: string | number) => `/billets/${id}`,
  commentaires:         "/commentaires",
  commentaireDetail:    (id: string | number) => `/commentaires/${id}`,
  categories:           "/categories",
  categorieDetail:      (id: string | number) => `/categories/${id}`,
  user:                 "/user",
  login:                "/login",
  logout:               "/user/logout",
  register:             "/register",
  csrfCookie:           `${APP_BASE_URL}/sanctum/csrf-cookie`,
} as const;
 
export const PROXY_ENDPOINTS = {
  login:    "/api/auth/login",
  register: "/api/auth/register",
} as const;
 
