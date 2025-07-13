import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import rootReducer from "./rootReducer";

const store = configureStore({
    reducer: rootReducer
})

const Store = ({children}) => {
    return(
        <Provider store={store}>
            {children}
        </Provider>
    );
};

export default Store;
