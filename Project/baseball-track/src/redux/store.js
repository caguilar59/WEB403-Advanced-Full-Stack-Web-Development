import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";

const store = configureStore({
    reducer: {
        auth: authReducer
    }
});

try {
    sessionStorage.removeItem("baseball-track-auth");
} catch {
    // Session storage may be unavailable in restricted browser contexts.
}

export default store;
