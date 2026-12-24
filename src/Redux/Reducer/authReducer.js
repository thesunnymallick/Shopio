import { createReducer } from "@reduxjs/toolkit";

export const authReducer = createReducer(
  {
    isReady: false, // true when we know if someone is logged in
    isAuthauthenticate: false,
    userId: null,
    userName: null,
    userEmail: null,
    userPhoto: null,
  },
  (builder) => {
    builder.addCase("SET_ACTIVE_USER", (state, action) => {
      state.isReady = true;
      const { userEmail, userName, userId, userPhoto } = action.payload;
      if (userId && userEmail) {
        state.isAuthauthenticate = true;
        state.userId = userId;
        state.userEmail = userEmail;
        state.userPhoto = userPhoto || null;
        if (userName === null) {
          // No name yet: use the first part of the email
          const start = userEmail.split("@")[0];
          state.userName = start.charAt(0).toUpperCase() + start.slice(1);
        } else {
          state.userName = userName;
        }
      }
    });

    builder.addCase("REMOVE_ACTIVE_USER", (state) => {
      state.isReady = true;
      state.isAuthauthenticate = false;
      state.userId = null;
      state.userEmail = null;
      state.userName = null;
      state.userPhoto = null;
    });
  }
);
