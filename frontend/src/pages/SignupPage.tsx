import { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function SignupPage() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && user) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, authLoading, navigate]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      if (!name.trim() || !email.trim() || !password.trim()) {
        setError("Please fill out all fields.");
        return;
      }

      setLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 800));
        toast.success("Account created! Welcome to ThreatX.");
        navigate("/");
      } catch {
        setError("An unexpected error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [name, email, password, navigate]
  );

  return (
    <>
      <style>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #06080E;
          background-image: radial-gradient(circle at 50% 50%, rgba(30, 70, 160, 0.12) 0%, rgba(6, 8, 14, 1) 60%);
          color: #fff;
          padding: 20px;
          position: relative;
          overflow: hidden;
        }

        .auth-glow {
          position: absolute;
          width: 80vw;
          height: 80vw;
          max-width: 800px;
          max-height: 800px;
          background: radial-gradient(circle, rgba(46, 106, 255, 0.06) 0%, transparent 60%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 0;
        }

        .auth-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 420px;
          background: rgba(18, 20, 26, 0.7);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 24px;
          padding: 48px 40px 40px;
          box-shadow: 0 32px 64px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.04);
          transition: all 0.3s ease-out;
        }

        .auth-card:hover {
          box-shadow: 0 40px 80px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255,255,255,0.08);
          transform: scale(1.005);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .auth-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-bottom: 24px;
        }

        .auth-brand:hover {
          opacity: 0.85;
        }

        .auth-title {
          font-size: 20px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 6px;
          color: #fff;
          letter-spacing: -0.01em;
        }

        .auth-subtitle {
          font-size: 13px;
          color: #6A6D7A;
          text-align: center;
          margin-bottom: 32px;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .input-wrap {
          display: flex;
          align-items: center;
          background: #0D0F14;
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 0 16px;
          transition: border-color 0.2s, background 0.2s;
        }

        .input-wrap:focus-within {
          border-color: rgba(59, 130, 246, 0.5);
          background: #111319;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
        }

        .input-icon {
          color: #3A3D4A;
          flex-shrink: 0;
          margin-right: 12px;
        }

        .input-field {
          flex: 1;
          background: transparent;
          border: none;
          color: #fff;
          padding: 15px 0;
          outline: none;
        }

        .input-field::placeholder {
          color: #3A3D4A;
        }

        .eye-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #3C6EFF;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 8px;
          outline: none;
          transition: color 0.2s;
        }

        .eye-btn:hover {
          color: #5A85FF;
        }

        .auth-error {
          color: #F87171;
          text-align: center;
          margin-top: -2px;
          margin-bottom: 2px;
        }

        .btn-primary {
          width: 100%;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 12px;
          color: #fff;
          padding: 15px;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
          margin-top: 8px;
        }

        .btn-primary:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.13);
          filter: brightness(1.1);
          box-shadow: 0 4px 16px rgba(0,0,0,0.3);
        }

        .btn-primary:active:not(:disabled) {
          transform: scale(0.98);
          filter: brightness(0.95);
        }

        .btn-primary:disabled {
          opacity: 0.45;
          cursor: default;
        }

        .auth-footer {
          text-align: center;
          color: #555770;
          margin-top: 24px;
        }

        .auth-footer button {
          background: none;
          border: none;
          color: #3C6EFF;
          cursor: pointer;
          margin-left: 4px;
          padding: 0;
          transition: color 0.2s;
        }

        .auth-footer button:hover {
          color: #6E92FF;
        }

        .spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 480px) {
          .auth-card {
            padding: 36px 24px 32px;
          }
        }
      `}</style>

      <div className="auth-page">
        <div className="auth-glow" />

        <div className="auth-card">
          {/* Branding */}
          <div className="auth-brand" onClick={() => navigate("/")}>
            <Logo size="sm" />
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Threat<span className="text-[#22D3B6] drop-shadow-[0_0_10px_rgba(34,211,182,0.3)]">X</span>
              </h1>
          </div>

          <h1 className="auth-title">Create account</h1>
          <p className="auth-subtitle text-sm">Start securing your applications</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-wrap">
              <User className="input-icon" size={16} />
              <input
                className="input-field text-sm"
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="input-wrap">
              <Mail className="input-icon" size={16} />
              <input
                className="input-field text-sm"
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="input-wrap">
              <Lock className="input-icon" size={16} />
              <input
                className="input-field text-sm"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            {error && <div className="auth-error text-sm">{error}</div>}

            <button type="submit" className="btn-primary text-sm font-medium" disabled={loading}>
              {loading ? <span className="spinner" /> : "Create account"}
            </button>
          </form>

          <div className="auth-footer text-sm">
            Already have an account?
            <button type="button" className="font-medium" onClick={() => navigate("/")}>
              Log in
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
