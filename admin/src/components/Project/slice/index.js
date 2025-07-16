import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createProject } from "@api/projects"

const sliceName = "ProjectSlice";

export const createNewProject = createAsyncThunk(
    `${sliceName}/createNewProject`,
    async (data, { rejectWithValue }) => {
        try{
            return await createProject(data);
        } catch (err) {
            return rejectWithValue(err.response);
        }
    }
)

const projectSlice = createSlice({
    name: sliceName,
    initialState: {
        loading: false,
        errMsg: null,
        projectDetails: null
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(createNewProject.pending, (state) => {
            state.loading = true;
            state.errMsg = null;
        });
        builder.addCase(createNewProject.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.projectDetails = payload.data;
        });
        builder.addCase(createNewProject.rejected, (state, { payload }) => {
            state.loading = false;
            state.errMsg = payload.data;
        })
    }
});

export const { } = projectSlice.actions;
export default projectSlice.reducer;

