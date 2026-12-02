"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BoutonEmprunt({ livreId, disponible }) {
  const [message, setMessage] = useState(null);
  const [erreur, setErreur] = useState(false);
  const [chargement, setChargement] = useState(false);
  const router = useRouter();

  const handleEmprunt = async () => {
    setChargement(true);
    setMessage(null);

    const res = await fetch(`/api/livres/${livreId}/emprunter`, {
      method: "POST",
    });
    const data = await res.json();

    if (!res.ok) {
      setErreur(true);
      setMessage(data.message);
    } else {
      setErreur(false);
      setMessage(data.message);
      router.refresh();
    }
    setChargement(false);
  };

  return (
    <div className="mt-4">
      {disponible && (
        <button onClick={handleEmprunt} disabled={chargement} className="btn btn-success">
          {chargement ? "Emprunt en cours..." : "Emprunter ce livre"}
        </button>
      )}

      {message && (<div className={`alert ${erreur ? "alert-danger" : "alert-success"} mt-3 mb-0`}>{message}</div>
      )}
    </div>
  );
}