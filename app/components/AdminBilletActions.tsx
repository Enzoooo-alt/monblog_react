"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { BilletService } from "../services/BilletService";
import type { Categorie } from "../types";

interface Props {
  billetId: string | number;
  titreActuel: string;
  contenuActuel: string;
  categoriesActuelles?: Categorie[];
}

export default function AdminBilletActions({
  billetId,
  titreActuel,
  contenuActuel,
  categoriesActuelles = [],
}: Props) {
  const router = useRouter();
  const [isDeleting, setIsDeleting]     = useState(false);
  const [showModal, setShowModal]       = useState(false);

  // Champs du formulaire d'édition
  const [titre, setTitre]               = useState(titreActuel);
  const [contenu, setContenu]           = useState(contenuActuel);
  const [allCategories, setAllCategories] = useState<Categorie[]>([]);
  const [selectedIds, setSelectedIds]   = useState<Set<number>>(
    new Set(categoriesActuelles.map((c) => Number(c.id)))
  );
  const [saving, setSaving]             = useState(false);
  const [error, setError]               = useState<string | null>(null);

  // Charge toutes les catégories disponibles à l'ouverture du modal
  useEffect(() => {
    if (!showModal) return;
    BilletService.fetchCategories()
      .then(setAllCategories)
      .catch(() => setError("Impossible de charger les catégories."));
  }, [showModal]);

  const toggleCategorie = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleDelete = async () => {
    if (!confirm("Voulez-vous vraiment supprimer ce billet ?")) return;
    setIsDeleting(true);
    try {
      await BilletService.deleteBillet(billetId);
      router.push("/");
    } catch {
      alert("Erreur lors de la suppression");
      setIsDeleting(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      const payload: { BIL_TITRE?: string; BIL_CONTENU?: string; categories?: number[] } = {};
      if (titre.trim() !== titreActuel)   payload.BIL_TITRE   = titre.trim();
      if (contenu.trim() !== contenuActuel) payload.BIL_CONTENU = contenu.trim();
      payload.categories = Array.from(selectedIds);

      await BilletService.updateBillet(billetId, payload);
      setShowModal(false);
      window.location.reload();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erreur lors de la modification.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* Boutons */}
      <div className="flex gap-2 mt-4 ml-auto">
        <button
          onClick={() => setShowModal(true)}
          className="bg-yellow-500 text-white flex-shrink flex h-6 px-4 items-center justify-center rounded-md font-bold text-xs"
        >
          Modifier
        </button>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="bg-red-600 text-white flex-shrink flex h-6 px-4 items-center justify-center rounded-md font-bold text-xs"
        >
          {isDeleting ? "Suppression..." : "Supprimer"}
        </button>
      </div>

      {/* Modal d'édition */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Modifier le billet</h2>

            {/* Titre */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Titre</label>
              <input
                type="text"
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Contenu */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Contenu</label>
              <textarea
                value={contenu}
                onChange={(e) => setContenu(e.target.value)}
                rows={4}
                className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
              />
            </div>

            {/* Catégories */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">Catégories</label>
              {allCategories.length === 0 ? (
                <p className="text-xs text-slate-400">Aucune catégorie disponible.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {allCategories.map((cat) => {
                    const checked = selectedIds.has(Number(cat.id));
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => toggleCategorie(Number(cat.id))}
                        className={`rounded-full px-3 py-1 text-xs font-semibold border transition-colors ${
                          checked
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-slate-600 border-slate-300 hover:border-blue-400"
                        }`}
                      >
                        {cat.Nom}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {error && <p className="text-xs text-red-600">{error}</p>}

            {/* Actions */}
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                Annuler
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
