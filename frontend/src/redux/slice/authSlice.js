import { createSlice } from "@reduxjs/toolkit";


// ! Initial State 
const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: JSON.parse(localStorage.getItem('userInfo')) || null // Default value is null
    },

    // ! 1. Reducers
    reducers: {
        loginAction: (state, action) => {
            state.user = action.payload;
        },
        // ! 2. Logout
        logoutAction: (state, action) => {
            state.user = null;
        }
    },
});
// ! Generate Actions
export const { loginAction, logoutAction } = authSlice.actions;
// ! Generate the reducer 
const authReducer = authSlice.reducer;
export default authReducer;