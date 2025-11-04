import { Dropdown } from "react-bootstrap";

function TableHeader({ dispatch, originalData }) {
  return (
    <thead>
      <tr>
        <th>
          User
          <Dropdown className="d-inline ms-2">
            <Dropdown.Toggle variant="secondary" size="sm">
              Sort
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item
                onClick={() => dispatch({ type: "SORT_USER_ASC" })}
              >
                Ascending
              </Dropdown.Item>
              <Dropdown.Item
                onClick={() => dispatch({ type: "SORT_USER_DESC" })}
              >
                Descending
              </Dropdown.Item>
              <Dropdown.Item
                onClick={() =>
                  dispatch({ type: "RESET", payload: originalData })
                }
              >
                Natural
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </th>
        <th>
          Post title
          <Dropdown className="d-inline ms-2">
            <Dropdown.Toggle variant="secondary" size="sm">
              Sort
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item
                onClick={() => dispatch({ type: "SORT_TITLE_ASC" })}
              >
                Ascending
              </Dropdown.Item>
              <Dropdown.Item
                onClick={() => dispatch({ type: "SORT_TITLE_DESC" })}
              >
                Descending
              </Dropdown.Item>
              <Dropdown.Item
                onClick={() =>
                  dispatch({ type: "RESET", payload: originalData })
                }
              >
                Natural
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </th>
        <th>
          Comments count
          <Dropdown className="d-inline ms-2">
            <Dropdown.Toggle variant="secondary" size="sm">
              Sort
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item
                onClick={() => dispatch({ type: "SORT_COMMENTS_ASC" })}
              >
                Ascending
              </Dropdown.Item>
              <Dropdown.Item
                onClick={() => dispatch({ type: "SORT_COMMENTS_DESC" })}
              >
                Descending
              </Dropdown.Item>
              <Dropdown.Item
                onClick={() =>
                  dispatch({ type: "RESET", payload: originalData })
                }
              >
                Natural
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </th>
      </tr>
    </thead>
  );
}

export default TableHeader;
