import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createProject, getProjects, deleteProject } from "@api/projects";
import { handleAPIError } from "@/utils/auth";

const sliceName = "ProjectSlice";

export const createNewProject = createAsyncThunk(
    `${sliceName}/createNewProject`,
    async (data, { rejectWithValue }) => {
        try{
            return await createProject(data);
        } catch (err) {
            if (err.response && err.response.status === 401) {
                handleAPIError(err, false);
            }
            return rejectWithValue(err.response);
        }
    }
);

export const getAllProjects = createAsyncThunk(
    `${sliceName}/getAllProjects`,
    async ({ page = 1, limit = 10 } = {}, { rejectWithValue }) => {
        try {
            return await getProjects(page, limit);
        } catch (err) {
            if (err.response && err.response.status === 401) {
                handleAPIError(err, false);
            }
            return rejectWithValue(err.response);
        }
    }
)

export const removeProject = createAsyncThunk(
    `${sliceName}/removeProject`,
    async (projectId, { rejectWithValue }) => {
        try {
            const response = await deleteProject(projectId);
            return { ...response, projectId }; // Include projectId in response for state update
        } catch (err) {
            // Handle authentication errors
            if (err.response && err.response.status === 401) {
                handleAPIError(err, false); // Don't show toast, let component handle it
            }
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
        pagination: {
            total: 0,
            page: 1,
            limit: 10,
            totalPages: 0
        },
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
            state.pagination = {
                total: payload.data.total,
                page: payload.data.page,
                limit: payload.data.limit,
                totalPages: payload.data.totalPages
            };
        });
        builder.addCase(getAllProjects.rejected, (state, { payload }) => {
            state.loading = false;
            state.errMsg = payload.data;
        });

        builder.addCase(removeProject.pending, (state) => {
            state.loading = true,
            state.errMsg = '';
        });
        builder.addCase(removeProject.fulfilled, (state, { payload }) => {
            state.loading = false;
            // Remove project from state using project_Id
            state.allProjects = state.allProjects.filter(
                project => project.project_Id !== payload.projectId
            );
        });
        builder.addCase(removeProject.rejected, (state, { payload }) => {
            state.loading = false;
            state.errMsg = payload.data;
        });
    }
});

export default projectSlice.reducer;

