import { useParams } from "react-router-dom";
import useFetch from "../data/useFetch";

function PostComments() {
  const { id } = useParams();
  const [comments] = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${id}/comments`
  );
  const [post] = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  return (
    <div className="container mt-4">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <h4>Komentarze:</h4>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <strong>{c.name}</strong> ({c.email}): {c.body}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostComments;
