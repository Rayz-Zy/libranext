"use client";

export default function Error({ error, reset }) {
  return (
    <div className="container py-4">
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Une erreur est survenue</h4>
        <p>{error.message}</p>
        <button onClick={() => reset()} className="btn btn-outline-danger btn-sm">Réessayer</button>
      </div>
    </div>
  );
}