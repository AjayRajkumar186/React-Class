import { useDispatch, useSelector } from "react-redux";
import { addUser, deleteUser, updateUser } from "../../UserSlice";
import { useState } from "react";

const CrudRedux = () => {


  const [name, setName] = useState("");
  const [updateId, setUpdateId] = useState("");
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.users);

  const handleSubmit = () => {
    if (name.trim() === "") return;
    if (updateId) {
      dispatch(updateUser({
        id: updateId,
        name: name
      }));
      setUpdateId("");
    } else {

      dispatch(addUser({
        id: Date.now(),
        name: name
      }));
    }
    setName("");

  };

  const handleDelete = (id) =>{
    alert("Are you sure to delete?");
    dispatch(deleteUser(id))

  }

  return (

    <div>
      <h1>Crud Redux Toolkit</h1>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={
        handleSubmit}>{updateId ? "Update" : "Add"}</button>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}
            <button onClick={() => {
              setName(user.name);
              setUpdateId(user.id);
            }}>Edit</button>
            <button onClick={() => handleDelete(user.id)}>Delete</button>

          </li>
        ))}
      </ul>
    </div>
  )
};

export default CrudRedux;