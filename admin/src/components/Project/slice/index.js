import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createProject, getProjects } from "@api/projects"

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
);

export const getAllProjects = createAsyncThunk(
    `${sliceName}/getAllProjects`,
    async (_, { rejectWithValue }) => {
        try {
            return await getProjects();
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
        projectDetails: null,
        allProjects: [],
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
        });

        builder.addCase(getAllProjects.pending, (state) => {
            state.loading = true;
            state.errMsg = null;
        });
        builder.addCase(getAllProjects.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.allProjects = payload.data.projects;
        });
        builder.addCase(getAllProjects.rejected, (state, { payload }) => {
            state.loading = false;
            state.errMsg = payload.data;
        });
    }
});

export default projectSlice.reducer;

