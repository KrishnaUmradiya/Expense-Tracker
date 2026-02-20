import { BrowserRouter as Router, Routes, Route, createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import AuthGuard from "./auth/authGuard";


const DefaultRoute = () => {
  const loginData = JSON.parse(localStorage.getItem("loginData"));
  if (loginData) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Navigate to="/login" replace />;
};

function App() {
 const route = createBrowserRouter([
  {
    path:"/",
    element:<DefaultRoute/>
  },
  {
    path:"/login",
    element: (
        <AuthGuard required={false}>
          <LoginPage />
        </AuthGuard>
      ),
  },
  {
    path:"/dashboard",
    element:(
        <AuthGuard required={true}>
          <Dashboard />
        </AuthGuard>
      ),
  }
  
 ])
 return <RouterProvider router={route}/>
}
export default App;