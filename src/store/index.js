import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./reducers/user";
import leadReducer from "./reducers/lead";
import meetingReducer from "./reducers/meeting";
import teamReducer from "./reducers/team";
import authReducer from "./reducers/auth";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    leads: leadReducer,
    meetings: meetingReducer,
    teams: teamReducer,
  },
  middleware: (getDefaultMiddleware) => [...getDefaultMiddleware()],
});
