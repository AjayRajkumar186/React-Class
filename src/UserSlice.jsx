//state,action,reducer
import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {

    users: []

}

const userSlice = createSlice({

    name: "users",

    initialState,

    reducers: {

        addUser: (state, action) => {

            state.users.push(action.payload);

        },
          updateUser: (state, action) => {
          const {id,name} =action.payload;
          const index = state.users.findIndex(u=>u.id===id);
          if(index!==-1){
          state.users[index].name=name; }
        },
        deleteUser:(state, action)=> {
          const id = action.payload
          state.users = state.users.filter(u=>u.id!==id);

        }

    }

});


/* import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk(

  "users/fetchUsers",

  async () => {

    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    return await response.json();

  }

)

const usersSlice = createSlice({

  name: "users",

  initialState: {

    users: [],

    loading: false,

    error: null

  },

  reducers: {},

  extraReducers: (builder) => {

    builder.addCase(fetchUsers.pending, (state) => {

      state.loading = true;

    })

      .addCase(fetchUsers.fulfilled, (state, action) => {

        state.loading = false;

        state.users = action.payload;

      })

      .addCase(fetchUsers.rejected, (state, action) => {

        state.loading = false;

        state.error = action.error.message;

      })

  }

})

 

export default usersSlice.reducer;


 */


 

export const { addUser,updateUser,deleteUser } = userSlice.actions;

export default userSlice.reducer;




