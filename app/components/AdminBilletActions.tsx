"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BilletService } from "../services/BilletService";

interface Props {
  billetId: string | number;
  titreActuel: string;
  contenuActuel: string;
}

export default function AdminBilletActions({ billetId, titreActuel, contenuActuel }: Props) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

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

  const handleEdit = () => {
    const nouveauTitre = prompt("Nouveau titre ?", titreActuel);
    if (nouveauTitre === null) return; // Annulé par l'utilisateur

    const nouveauContenu = prompt("Nouveau contenu ?", contenuActuel);
    if (nouveauContenu === null) return; // Annulé par l'utilisateur

    const payload: { BIL_TITRE?: string; BIL_CONTENU?: string } = {};
    if (nouveauTitre.trim() !== "" && nouveauTitre !== titreActuel) payload.BIL_TITRE = nouveauTitre;
    if (nouveauContenu.trim() !== "" && nouveauContenu !== contenuActuel) payload.BIL_CONTENU = nouveauContenu;

    // Si aucune modification n'a été faite, on ne fait rien
    if (Object.keys(payload).length === 0) return;

    BilletService.updateBillet(billetId, payload)
      .then(() => window.location.reload())
      .catch(() => alert("Erreur lors de la modification"));
  };

  return (
    <div className="flex gap-2 mt-4 ml-auto">
      <button onClick={handleEdit} className="bg-yellow-500 text-white flex-shrink flex h-6 px-4 items-center justify-center rounded-md font-bold text-xs">
        Modifier
      </button>
      <button onClick={handleDelete} disabled={isDeleting} className="bg-red-600 text-white flex-shrink flex h-6 px-4 items-center justify-center rounded-md font-bold text-xs">
        {isDeleting ? "Suppression..." : "Supprimer"}
      </button>
    </div>
  );
}