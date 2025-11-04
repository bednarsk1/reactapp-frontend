import { useEffect, useReducer, useState } from "react";
import useFetch from "../data/useFetch";
import TableHeader from "../components/TableHeader";
import TableRow from "../components/TableRow";
import TableDataReducer from "../data/TableDataReducer";

function Lab05() {
  const [posts] = useFetch("https://jsonplaceholder.typicode.com/posts");
  const [users] = useFetch("https://jsonplaceholder.typicode.com/users");
  const [comments] = useFetch("https://jsonplaceholder.typicode.com/comments");

  const [originalData, setOriginalData] = useState([]);
  const [tableData, dispatch] = useReducer(TableDataReducer, []);

  useEffect(() => {
    const combined = posts.map((p) => ({
      user: users.find((u) => u.id === p.userId),
      post: p,
      comments: comments.filter((c) => c.postId === p.id),
    }));
    setOriginalData(combined);
    dispatch({ type: "RESET", payload: combined });
  }, [posts, users, comments]);

  return (
    <div className="container mt-4">
      <h2>Lab 05 — Tabela postów</h2>
      <table className="table table-bordered table-striped mt-3">
        <TableHeader dispatch={dispatch} originalData={originalData} />
        <tbody>
          {tableData.map(({ user, post, comments }) => (
            <TableRow
              key={post.id}
              user={user}
              post={post}
              comments={comments}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Lab05;
