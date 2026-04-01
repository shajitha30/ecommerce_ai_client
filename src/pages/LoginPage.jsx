import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { authAPI, authUtils, cartAPI } from "../services/api";
import "./LoginPage.css";

const validate = (fields) => {
  const errors = {};
  if (!fields.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = "Enter a valid email address.";
  if (!fields.password) errors.password = "Password is required.";
  else if (fields.password.length < 6)
    errors.password = "Password must be at least 6 characters.";
  return errors;
};

const EyeIcon = ({ open }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {open ? (
      <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
    ) : (
      <><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" /></>
    )}
  </svg>
);

export default function LoginPage() {
  const navigate = useNavigate();
  const [fields, setFields] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [focused, setFocused] = useState("");
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((p) => ({ ...p, [name]: value }));
    if (touched[name]) {
      const errs = validate({ ...fields, [name]: value });
      setErrors((p) => ({ ...p, [name]: errs[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));
    setFocused("");
    const errs = validate({ ...fields, [name]: fields[name] });
    setErrors((p) => ({ ...p, [name]: errs[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = { email: true, password: true };
    setTouched(allTouched);
    const errs = validate(fields);
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.login({
        email: fields.email,
        password: fields.password,
      });

      // Save auth data
      authUtils.setAuth(
        response.data.token,
        response.data.refreshToken,
        response.data.user
      );

      // Merge cart if there was a guest session
      const sessionId = localStorage.getItem('sessionId');
      if (sessionId) {
        try {
          await cartAPI.mergeCart(sessionId);
        } catch (err) {
          console.log('Cart merge failed or not needed');
        }
      }

      setLoading(false);
      navigate("/landing");
    } catch (error) {
      setLoading(false);
      setErrors({
        general: error.data?.message || 'Login failed. Please try again.',
      });
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const errorVariants = {
    hidden: { opacity: 0, y: -6, height: 0 },
    visible: { opacity: 1, y: 0, height: "auto", transition: { duration: 0.25 } },
    exit: { opacity: 0, height: 0, transition: { duration: 0.2 } },
  };

  return (
    <div className="login-root">
      {/* Animated background panels */}
      <div className="login-bg">
        <div className="lbg-panel lbg-left" />
        <div className="lbg-panel lbg-right" />
        <div className="lbg-lines" />
      </div>

      <div className="login-layout">
        {/* Left panel — decorative */}
        <motion.div
          className="login-deco"
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="deco-content">
            <div className="deco-brand">◆ LUXE</div>
            <h2 className="deco-headline">
              Curated for<br />the Discerning Few
            </h2>
            <p className="deco-body">
              Premium products, exclusive offers, and a seamless luxury shopping experience — all in one place.
            </p>
            <div className="deco-stats">
              {[["50K+", "Members"], ["200+", "Brands"], ["4.9★", "Rated"]].map(([num, lbl]) => (
                <div className="deco-stat" key={lbl}>
                  <span className="stat-num">{num}</span>
                  <span className="stat-lbl">{lbl}</span>
                </div>
              ))}
            </div>
            <div className="deco-orbs">
              <div className="deco-orb deco-orb-1" />
              <div className="deco-orb deco-orb-2" />
            </div>
          </div>
        </motion.div>

        {/* Right panel — form */}
        <motion.div
          className="login-form-panel"
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <motion.div
            className={`login-card ${shake ? "shake" : ""}`}
            animate={shake ? { x: [-8, 8, -6, 6, -4, 4, 0] } : { x: 0 }}
            transition={{ duration: 0.45 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              <div className="login-header">
                <div className="login-badge">Welcome back</div>
                <h1 className="login-title">Sign In</h1>
                <p className="login-sub">Access your exclusive account</p>
              </div>

              {errors.general && (
                <motion.div
                  className="error-banner"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    background: '#fee2e2',
                    color: '#dc2626',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    marginBottom: '16px',
                    fontSize: '14px',
                  }}
                >
                  {errors.general}
                </motion.div>
              )}
              <form className="login-form" onSubmit={handleSubmit} noValidate>
                {/* Email */}
                <div className="lfield-group">
                  <label className="lfield-label">Email Address</label>
                  <div className={`linput-wrap ${focused === "email" ? "linput-focused" : ""} ${errors.email && touched.email ? "linput-error" : ""}`}>
                    <span className="linput-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </span>
                    <input
                      type="email" name="email" placeholder="john@example.com"
                      value={fields.email} onChange={handleChange}
                      onFocus={() => setFocused("email")} onBlur={handleBlur}
                      autoComplete="email"
                    />
                  </div>
                  <AnimatePresence>
                    {errors.email && touched.email && (
                      <motion.p className="lfield-error" variants={errorVariants} initial="hidden" animate="visible" exit="exit">
                        {errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Password */}
                <div className="lfield-group">
                  <div className="lfield-label-row">
                    <label className="lfield-label">Password</label>
                    <a href="#!" className="forgot-link">Forgot password?</a>
                  </div>
                  <div className={`linput-wrap ${focused === "password" ? "linput-focused" : ""} ${errors.password && touched.password ? "linput-error" : ""}`}>
                    <span className="linput-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
                      </svg>
                    </span>
                    <input
                      type={showPass ? "text" : "password"} name="password" placeholder="Your password"
                      value={fields.password} onChange={handleChange}
                      onFocus={() => setFocused("password")} onBlur={handleBlur}
                      autoComplete="current-password"
                    />
                    <button type="button" className="leye-btn" onClick={() => setShowPass(!showPass)} tabIndex={-1}>
                      <EyeIcon open={showPass} />
                    </button>
                  </div>
                  <AnimatePresence>
                    {errors.password && touched.password && (
                      <motion.p className="lfield-error" variants={errorVariants} initial="hidden" animate="visible" exit="exit">
                        {errors.password}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  className={`login-btn ${loading ? "login-btn--loading" : ""}`}
                  whileHover={!loading ? { scale: 1.02, boxShadow: "0 10px 36px rgba(196,160,100,0.5)" } : {}}
                  whileTap={!loading ? { scale: 0.98 } : {}}
                  disabled={loading}
                >
                  {loading ? (
                    <span className="loader-ring" />
                  ) : (
                    <>
                      <span>Sign In</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                      </svg>
                    </>
                  )}
                </motion.button>

                {/* Divider */}
                <div className="login-divider">
                  <span />
                  <p>or</p>
                  <span />
                </div>

                {/* Social */}
                <div className="social-row">
                  {["Google", "Apple"].map((s) => (
                    <motion.button
                      key={s} type="button" className="social-btn"
                      whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    >
                      {s === "Google" ? (
                        <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0112 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115z"/><path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 01-6.723-4.823l-4.04 3.067A11.965 11.965 0 0012 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987z"/><path fill="#4A90E2" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21z"/><path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 014.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 000 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067z"/></svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                      )}
                      <span>Continue with {s}</span>
                    </motion.button>
                  ))}
                </div>
              </form>

              <p className="login-footer">
                New to Luxe?{" "}
                <Link to="/signup" className="login-link">Create Account</Link>
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}