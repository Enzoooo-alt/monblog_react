"use client";

import { BilletService } from "../services/BilletService";

export default function AdminCommentActions({ commentId }: { commentId: string | number }) {
  
  const handleDelete = async () => {
    if (!confirm("Supprimer ce commentaire ?")) return;
    try {
      await BilletService.deleteCommentaire(commentId);
      window.location.reload();
    } catch {
      alert("Erreur lors de la suppression");
    }
  };

  return (
    <button onClick={handleDelete} className="text-red-500 text-sm hover:underline ml-4">
      Supprimer
    </button>
  );
}
