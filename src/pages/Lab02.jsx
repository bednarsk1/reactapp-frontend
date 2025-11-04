import React from "react";
import { useParams } from "react-router-dom";
import { people } from "../module-data";
import ProfileCard from "../components/ProfileCard";

function Lab02() {
  const { id } = useParams();

  // Jeśli nie ma ID, pokaż komunikat domyślny
  if (!id) {
    return <h2 style={{ textAlign: "center" }}>Brak identyfikatora osoby.</h2>;
  }

  // Jeśli ID jest nieprawidłowe (np. tekst), pokaż błąd
  const numericId = parseInt(id);
  if (isNaN(numericId)) {
    return (
      <h2 style={{ textAlign: "center" }}>Nieprawidłowy identyfikator.</h2>
    );
  }

  // Szukaj osoby
  const person = people.find((p) => p.id === numericId);

  if (!person) {
    return (
      <h2 style={{ textAlign: "center" }}>
        Nie znaleziono osoby o identyfikatorze: {id}
      </h2>
    );
  }

  // Wyświetl profil
  return (
    <div
      style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}
    >
      <ProfileCard {...person} />
    </div>
  );
}

export default Lab02;
