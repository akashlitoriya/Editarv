import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: 'User',
    initialState:{
        name: "",
    },
    reducers: {
        setName(state, payload){
            state.name = payload
        }
    }
})

export const { setName } = userSlice.actions;
export default userSlice.reducer;

