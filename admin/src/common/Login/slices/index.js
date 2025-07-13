import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { login } from "@api/auth";

const initialState = {
    loading: false,
    error: null,
    user: null
};

export const loginCall = createAsyncThunk(
    'user/login',
    async (data, { rejectWithValue }) => {
        try {
            const response = await login(data);
            return response.data;
        } catch (error) {
            return rejectWithValue(error?.response?.data?.message || error.message);
        }
    }
);

const userSlice = createSlice({
    name: 'User',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginCall.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginCall.fulfilled, (state, action) => {
                state.user = action.payload;
                state.loading = false;
                state.error = null;
            })
            .addCase(loginCall.rejected, (state, action) => {
                state.error = action.payload;
                state.loading = false;
            });
    }
});

export default userSlice.reducer;
