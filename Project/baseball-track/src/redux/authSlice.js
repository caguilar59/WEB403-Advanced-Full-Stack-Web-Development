import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null,
    isAuthenticated: false,
    isReady: false
};

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        login: (state, action) => {
            state.user = action.payload.user || action.payload;
            state.isAuthenticated = true;
            state.isReady = true;
        },

        updateUser: (state, action) => {
            state.user = { ...state.user, ...action.payload };
        },

        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.isReady = true;
        },

        authChecked: (state) => {
            state.isReady = true;
        }
    }
});

export const { login, logout, updateUser, authChecked } = authSlice.actions;

export default authSlice.reducer;
