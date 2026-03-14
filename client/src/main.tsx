import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import AuthContext from "./context/AuthContext.tsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserContext from "./context/UserContext.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <AuthContext>
      <UserContext>
      <App />
      </UserContext>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </AuthContext>
  </BrowserRouter>
);