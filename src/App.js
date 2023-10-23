import "./App.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Login from "./pages/Login";
import MainLayout from "./layouts/MainLayout";
import Test from "./pages/Test";

function App() {
  const router = createBrowserRouter([
    {
      path: "/auth/login",
      element: <Login />,
    },
    {
      path: "/axproperty",
      element: <MainLayout />,
      children: [
        {
          path: "users",
          element: <Test />,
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
