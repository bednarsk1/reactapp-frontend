import { useParams } from "react-router-dom";
import useFetch from "../data/useFetch";

function UserDetails() {
  const { id } = useParams();
  const [user] = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);

  if (!user) return <p>Ładowanie danych użytkownika...</p>;

  return (
    <div className="container mt-4">
      <h2>Dane użytkownika: {user.name}</h2>
      <ul>
        <li>
          <strong>Email:</strong> {user.email}
        </li>
        <li>
          <strong>Telefon:</strong> {user.phone}
        </li>
        <li>
          <strong>Strona:</strong> {user.website}
        </li>
        <li>
          <strong>Firma:</strong> {user.company?.name}
        </li>
        <li>
          <strong>Miasto:</strong> {user.address?.city}
        </li>
      </ul>
    </div>
  );
}

export default UserDetails;
