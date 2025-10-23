import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { login, validators } from "../services/api";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tocado, setTocado] = useState({});
  const [errores, setErrores] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const refs = {
    email: useRef(null),
    password: useRef(null),
  };

  const setTouched = (k) => setTocado((s) => ({ ...s, [k]: true }));

  const validar = () => {
    const e = {};
    if (!validators.email(email))
      e.email =
        "Correo inválido o dominio no permitido (duoc.cl, profesor.duoc.cl o gmail.com).";
    if (!password) e.password = "Contraseña requerida.";
    setErrores(e);
    return e;
  };

  const invalid = (k) =>
    (submitted || tocado[k]) && errores[k] ? "is-invalid" : "";

  const focusPrimerInvalido = (eObj) => {
    const orden = ["email", "password"];
    const target = orden.find((k) => eObj[k]);
    if (target && refs[target]?.current) {
      refs[target].current.focus();
      refs[target].current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setSubmitted(true);
    setServerError("");
    const e = validar();
    if (Object.keys(e).length) {
      focusPrimerInvalido(e);
      return;
    }
    try {
      setLoading(true);
      await login(email.trim(), password);
      navigate("/", { replace: true });
    } catch (err) {
      // preparado para backend: si viene 401, mostramos mensaje arriba
      const status = err?.response?.status;
      if (status === 401) {
        setServerError("Credenciales incorrectas. Verifica tu correo y contraseña.");
        // marcamos ambos como invalidos para feedback visual
        setErrores({ email: " ", password: " " });
        setTouched("email");
        setTouched("password");
        refs.email.current?.focus();
      } else {
        setServerError("No se pudo iniciar sesión. Intenta nuevamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container d-flex align-items-center justify-content-center min-vh-100">
      <div className="login-card">
        <h1 className="login-title">Login</h1>

        {serverError && (
          <div className="alert alert-danger py-2" role="alert">
            {serverError}
          </div>
        )}

        <form onSubmit={onSubmit} noValidate>
          <div className="mb-3">
            <label>Correo</label>
            <input
              ref={refs.email}
              type="email"
              className={`form-control ${invalid("email")}`}
              placeholder="usuario@duoc.cl"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setTouched("email");
              }}
              onBlur={validar}
            />
            {(submitted || tocado.email) && errores.email && (
              <div className="invalid-feedback">{errores.email}</div>
            )}
            <div className="form-text">
              Solo @duoc.cl, @profesor.duoc.cl o @gmail.com
            </div>
          </div>

          <div className="mb-3">
            <label>Contraseña</label>
            <input
              ref={refs.password}
              type="password"
              className={`form-control ${invalid("password")}`}
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setTouched("password");
              }}
              onBlur={validar}
            />
            {(submitted || tocado.password) && errores.password && (
              <div className="invalid-feedback">{errores.password}</div>
            )}
          </div>

          <button className="btn btn-primary w-100 mt-2" type="submit" disabled={loading}>
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </div>
  );

}
