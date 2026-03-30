import { Route, Routes } from "react-router-dom";
import Form from "./components/Form";
import Login from "./pages/Login";
import ForgotPassword from "./components/ForgotPassword";
import LoginForm from "./components/LoginForm";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <div>
      <main>
        <Routes>
          <Route path="/register" element={<Form />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/login-form" element={<LoginForm />} />
        </Routes>
      </main>
      <ToastContainer />
    </div>
  );
}

export default App;
