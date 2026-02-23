import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Citizen");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const isValidGmail = (email) => {
    return email.endsWith("@gmail.com");
  };

  const handleSubmit = () => {
    setError("");

    if (!isValidGmail(email)) {
      setError("Email must end with @gmail.com");
      return;
    }

    if (isLogin) {
      // LOGIN LOGIC
      const storedUser = JSON.parse(localStorage.getItem(email));

      if (storedUser && storedUser.password === password) {
        
        // ✅ STORE LOGIN SESSION
        localStorage.setItem("userEmail", storedUser.email);
        localStorage.setItem("userRole", storedUser.role);
        localStorage.setItem("userName", storedUser.name);

        // ✅ REDIRECT
        if (storedUser.role === "Citizen") {
          navigate("/citizen", { replace: true });
        } else if (storedUser.role === "Admin") {
          navigate("/admin", { replace: true });
        } else if (storedUser.role === "Educator") {
          navigate("/educator", { replace: true });
        } else if (storedUser.role === "Legal Expert") {
          navigate("/legal", { replace: true });
        }

      } else {
        setError("Invalid email or password");
      }

    } else {
      // SIGNUP LOGIC
      if (!name || !email || !password) {
        setError("All fields are required");
        return;
      }

      const newUser = {
        name,
        email,
        password,
        role
      };

      localStorage.setItem(email, JSON.stringify(newUser));

      alert("Account created successfully! Please login.");

      setIsLogin(true);
      setName("");
      setEmail("");
      setPassword("");
      setRole("Citizen");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md">

        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Constitution Portal
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Learn • Understand • Empower
          </p>
        </div>

        <div className="flex mb-6 border rounded-lg overflow-hidden">
          <button
            onClick={() => setIsLogin(true)}
            className={`w-1/2 py-2 ${
              isLogin
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`w-1/2 py-2 ${
              !isLogin
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Sign Up
          </button>
        </div>

        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
            >
              <option>Citizen</option>
              <option>Admin</option>
              <option>Educator</option>
              <option>Legal Expert</option>
            </select>
          </>
        )}

        <input
          type="email"
          placeholder="Enter Email (@gmail.com)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 mb-4"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 mb-4"
        />

        {error && (
          <p className="text-red-500 text-sm mb-4">{error}</p>
        )}

        <button
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-orange-500 to-green-600 text-white py-3 rounded-lg font-semibold"
        >
          {isLogin ? "Login" : "Create Account"}
        </button>

      </div>
    </div>
  );
}

export default Login;
