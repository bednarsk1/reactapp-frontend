import ProfileParagraph from "./ProfileParagraph";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import useData from "../hooks/useData"; // ✅ własny hook do danych
import useDispatch from "../hooks/useDispatch"; // ✅ własny hook do dispatcha

function ProfileCard({ id }) {
  const items = useData();
  const dispatch = useDispatch();
  const profile = items.find((p) => p.id === id);
  const navigate = useNavigate();

  if (!profile) return null;

  return (
    <div className="card shadow-sm p-4 mb-4 bg-light">
      <h2 className="card-title text-warning mb-4">Profil użytkownika</h2>

      {profile.photo && (
        <img
          src={profile.photo}
          alt="Zdjęcie użytkownika"
          className="img-fluid mb-3"
        />
      )}

      <ProfileParagraph label="Imię i nazwisko" title={profile.name} />
      <ProfileParagraph label="Email" title={profile.email} />
      <ProfileParagraph label="Telefon" title={profile.phone} />
      <ProfileParagraph label="Data urodzin" title={profile.birthDate} />
      <ProfileParagraph label="Ocena" title={profile.rating} />
      <ProfileParagraph
        label="Zaznaczony"
        title={profile.check ? "Tak" : "Nie"}
      />

      {profile.url && (
        <a href={profile.url} target="_blank" rel="noopener noreferrer">
          Strona użytkownika
        </a>
      )}

      <Button
        variant="warning"
        className="mt-3"
        onClick={() => navigate(`/lab04/edit/${id}`)}
      >
        Edytuj
      </Button>
    </div>
  );
}

export default ProfileCard;
