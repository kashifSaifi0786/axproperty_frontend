import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducers/auth";
import userReducer from "./reducers/user";
import leadReducer from "./reducers/lead";
import teamReducer from "./reducers/team";
import meetingReducer from "./reducers/meeting";
import bookingReducer from "./reducers/booking";
import developerReducer from "./reducers/developer";
import queryReducer from "./reducers/query";
import queryDataReducer from "./reducers/queryData";
import { notificationApi } from "./services/notification";
import { hrmsNotificationApi } from "./services/hrmsNotifications";
import { creditLeavesApi } from "./services/creditLeavesData";
import { latestAuthApi } from "./services/authService";
import { attendaceApi } from "./services/attendance";
import { leaveApi } from "./services/leaves";
import { userApi } from "./services/user";
import { leadsApi } from "./services/leads";
import { leadDetailsApi } from "./services/leadDetail";
import { assignUsersAPi } from "./services/assigningUsers";

export const store = configureStore({
  reducer: {
    [notificationApi.reducerPath]: notificationApi.reducer,
    [hrmsNotificationApi.reducerPath]: hrmsNotificationApi.reducer,
    [creditLeavesApi.reducerPath]: creditLeavesApi.reducer,
    [latestAuthApi.reducerPath]: latestAuthApi.reducer,
    [attendaceApi.reducerPath]: attendaceApi.reducer,
    [leaveApi.reducerPath]: leaveApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [leadsApi.reducerPath]: leadsApi.reducer,
    [leadDetailsApi.reducerPath]: leadDetailsApi.reducer,
    [assignUsersAPi.reducerPath]: assignUsersAPi.reducer,
    auth: authReducer,
    users: userReducer,
    leads: leadReducer,
    meetings: meetingReducer,
    teams: teamReducer,
    bookings: bookingReducer,
    developers: developerReducer,
    query: queryReducer,
    advanceSearch: queryDataReducer,
  },
  middleware: (getDefaultMiddleware) =>
    [...getDefaultMiddleware()].concat(
      notificationApi.middleware,
      hrmsNotificationApi.middleware,
      creditLeavesApi.middleware,
      latestAuthApi.middleware,
      attendaceApi.middleware,
      leaveApi.middleware,
      userApi.middleware,
      leadsApi.middleware,
      leadDetailsApi.middleware,
      assignUsersAPi.middleware
    ),
});
