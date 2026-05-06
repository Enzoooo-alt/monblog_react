"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { BilletService } from "../services/BilletService";
import type { CurrentUser } from "../types";

export default function ProfilPage() {
  const router = useRouter();
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", password_confirmation: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    // On récupère l'utilisateur actuel au chargement de la page
    BilletService.fetchCurrentUser()
      .then((u) => {
        setUser(u);
        setFormData((prev) => ({ 
          ...prev, 
          name: u.name || ('nom' in u ? u.nom as string : "") || "", 
          email: u.email || "" 
        }));
      })
      .catch(() => router.push("/login")); // Si non connecté, retour au login
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    
    try {
      // On prépare les données à envoyer
      const payload: {
        name: string;
        email: string;
        password?: string;
        password_confirmation?: string;
      } = {
        name: formData.name,
        email: formData.email,
      };

      // On n'ajoute le mot de passe que s'il a été rempli
      if (formData.password) {
        payload.password = formData.password;
        payload.password_confirmation = formData.password_confirmation;
      }

      await BilletService.updateUser(payload);
      setSuccess("Profil mis à jour avec succès !");
      
      // On vide les champs de mot de passe après succès
      setFormData((prev) => ({ ...prev, password: "", password_confirmation: "" }));
      
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erreur lors de la mise à jour.");
      }
    }
  };

  if (!user) return <p className="text-center py-10 text-slate-500">Chargement de votre profil...</p>;

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mt-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Mon Profil</h1>
        <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
          Retour au blog
        </Link>
      </div>

      {error && <p className="text-red-600 mb-4 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}
      {success && <p className="text-green-700 mb-4 text-sm font-medium bg-green-50 p-3 rounded-lg border border-green-100">{success}</p>}
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nom</label>
          <input 
            type="text" required
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input 
            type="email" required
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        
        <div className="border-t border-slate-100 pt-5 mt-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Nouveau mot de passe</label>
          <input 
            type="password" placeholder="Laissez vide pour ne rien changer"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>
        
        {formData.password && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Confirmer le mot de passe</label>
            <input 
              type="password" required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={formData.password_confirmation}
              onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
            />
          </div>
        )}
        
        <button type="submit" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors mt-4 shadow-sm">
          Enregistrer les modifications
        </button>
      </form>
    </div>
  );
}