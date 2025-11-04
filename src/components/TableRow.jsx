import { Link } from "react-router-dom";
import Accordion from "react-bootstrap/Accordion";

function TableRow({ user, post, comments }) {
  return (
    <tr>
      <td>
        <Link to={`/lab5/users/${user?.id}`}>{user?.name || "Unknown"}</Link>
      </td>
      <td>
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header>
              <span style={{ fontWeight: "normal", fontSize: "1rem" }}>
                {post.title}
              </span>
            </Accordion.Header>
            <Accordion.Body>{post.body}</Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </td>
      <td>
        <Link to={`/lab5/posts/${post.id}/comments`}>{comments.length}</Link>
      </td>
    </tr>
  );
}

export default TableRow;
