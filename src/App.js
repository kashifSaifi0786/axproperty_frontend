import { lazy } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Loadable from "./components/Loadable";
// import Login from "./pages/Login";
import MainLayout from "./layouts/MainLayout";
// import UserList from "./pages/Users/UserList";
import "./App.css";

//lazy loading
const Login = Loadable(lazy(() => import("./pages/Login")));
const UserList = Loadable(lazy(() => import("./pages/Users/UserList")));
const AddUser = Loadable(lazy(() => import("./pages/Users/AddUser")));

function App() {
  const router = createBrowserRouter([
    {
      path: "/auth/login",
      element: <Login />,
    },
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "users",
          element: <UserList />,
        },
        {
          path: "users/addUser",
          element: <AddUser />,
        },
      ],
    },
    // {
    //   path: "/userForm",
    //   element: <UserForm />,
    // },
    // {
    //   path: "/users",
    //   element: <UserList />,
    // },
    // {
    //   path: "/teamForm",
    //   element: <TeamForm />,
    // },
    // {
    //   path: "/teams",
    //   element: <TeamList />,
    // },
    // {
    //   path: "/leadForm/:id",
    //   element: <LeadForm />,
    // },
    // {
    //   path: "/leads",
    //   element: <LeadList />,
    // },
    // {
    //   path: "/lead/:id",
    //   element: <LeadDetails />,
    // },
    // {
    //   path: "/meetings",
    //   element: <MeetingList />,
    // },
    // {
    //   path: "/meetingForm",
    //   element: <MeetingForm />,
    // },
    // {
    //   path: "/meeting/:id",
    //   element: <MeetingDetails />,
    // },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
