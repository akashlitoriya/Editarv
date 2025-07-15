import { combineReducers } from "@reduxjs/toolkit";
import userSlice from '@store/tempReducer';
import projectSlice from '@/components/Project/slice'

const rootReducer = combineReducers({
    user: userSlice,
    project: projectSlice
});

export default rootReducer;
