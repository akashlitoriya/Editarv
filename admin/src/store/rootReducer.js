import { combineReducers } from "@reduxjs/toolkit";
import userSlice from '@store/tempReducer';

const rootReducer = combineReducers({
    user: userSlice
});

export default rootReducer;
