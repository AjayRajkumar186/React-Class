import React from "react";
import { useDispatch, useSelector } from "react-redux";

const items = [
  "Apple",
  "Banana",
  "Mango",
  "Orange",
  "Pineapple",
];

const SearchRedux = () => {
  const dispatch = useDispatch();
  const query = useSelector((state) => state.search.query);

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ marginTop: "20px", marginLeft: "5px" }}>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) =>
          dispatch({
            type: "SET_SEARCH",
            payload: e.target.value,
          })
        }
        style={{ padding: "8px", width: "200px" }}
      />

      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default SearchRedux;
