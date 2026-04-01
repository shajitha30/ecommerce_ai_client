import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { authAPI, authUtils } from "../services/api";
import "./SignupPage.css";

const inputVariants = {
  focus: { scale: 1.01, transition: { duration: 0.2 } },
  blur: { scale: 1, transition: { duration: 0.2 } },
};

const errorVariants = {
  hidden: { opacity: 0, y: -6, height: 0 },
  visible: { opacity: 1, y: 0, height: "auto", transition: { duration: 0.25 } },
  exit: { opacity: 0, y: -4, height: 0, transition: { duration: 0.2 } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const validate = (fields) => {
  const errors = {};
  if (!fields.fullName.trim()) errors.fullName = "Full name is required.";
  else if (fields.fullName.trim().length < 2)
    errors.fullName = "Name must be at least 2 characters.";

  if (!fields.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = "Enter a valid email address.";

  if (!fields.phone.trim()) errors.phone = "Phone number is required.";
  else if (!/^\+?[\d\s\-]{7,15}$/.test(fields.phone))
    errors.phone = "Enter a valid phone number.";

  if (!fields.password) errors.password = "Password is required.";
  else if (fields.password.length < 8)
    errors.password = "Password must be at least 8 characters.";
  else if (!/(?=.*[A-Z])(?=.*\d)/.test(fields.password))
    errors.password = "Include at least one uppercase letter and one number.";

  if (!fields.confirmPassword)
    errors.confirmPassword = "Please confirm your password.";
  else if (fields.password !== fields.confirmPassword)
    errors.confirmPassword = "Passwords do not match.";

  return errors;
};

const EyeIcon = ({ open }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {open ? (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ) : (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    )}
  </svg>
);

export default function SignupPage() {
  const navigate = useNavigate();
  const [fields, setFields] = useState({
    fullName: "", email: "", phone: "", password: "", confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...fields, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setFocused("");
    const newErrors = validate({ ...fields, [name]: fields[name] });
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = Object.keys(fields).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);
    const newErrors = validate(fields);
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      try {
        const response = await authAPI.register({
          fullName: fields.fullName,
          email: fields.email,
          phone: fields.phone,
          password: fields.password,
        });

        // Auto-login after registration
        authUtils.setAuth(
          response.data.token,
          response.data.refreshToken,
          response.data.user
        );

        setSuccess(true);
        setTimeout(() => navigate("/landing"), 1600);
      } catch (error) {
        setLoading(false);
        setErrors({
          general: error.data?.message || 'Registration failed. Please try again.',
        });
      }
    }
  };

  const getStrength = () => {
    const p = fields.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/\d/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  };

  const strength = getStrength();
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthClass = ["", "weak", "fair", "good", "strong"][strength];

  return (
    <div className="signup-root">
      <div className="signup-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      <motion.div
        className="signup-card"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="signup-inner"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Brand */}
          <motion.div className="signup-brand" variants={itemVariants}>
            <div className="brand-mark">
              <span>◆</span>
            </div>
            <p className="brand-name">LUXE</p>
          </motion.div>

          <motion.h1 className="signup-title" variants={itemVariants}>
            Create Account
          </motion.h1>
          <motion.p className="signup-sub" variants={itemVariants}>
            Join the world of premium shopping
          </motion.p>

          {errors.general && (
            <motion.div
              variants={itemVariants}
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

          <AnimatePresence>
            {success && (
              <motion.div
                className="success-banner"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                ✓ Account created! Redirecting…
              </motion.div>
            )}
          </AnimatePresence>

          <form className="signup-form" onSubmit={handleSubmit} noValidate>
            {/* Full Name */}
            <motion.div className="field-group" variants={itemVariants}>
              <label className="field-label">Full Name</label>
              <motion.div
                className={`input-wrap ${focused === "fullName" ? "input-focused" : ""} ${errors.fullName && touched.fullName ? "input-error" : ""}`}
                variants={inputVariants}
                animate={focused === "fullName" ? "focus" : "blur"}
              >
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  type="text" name="fullName" placeholder="John Doe"
                  value={fields.fullName} onChange={handleChange}
                  onFocus={() => setFocused("fullName")} onBlur={handleBlur}
                  autoComplete="name"
                />
              </motion.div>
              <AnimatePresence>
                {errors.fullName && touched.fullName && (
                  <motion.p className="field-error" variants={errorVariants} initial="hidden" animate="visible" exit="exit">
                    {errors.fullName}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Email */}
            <motion.div className="field-group" variants={itemVariants}>
              <label className="field-label">Email Address</label>
              <motion.div
                className={`input-wrap ${focused === "email" ? "input-focused" : ""} ${errors.email && touched.email ? "input-error" : ""}`}
                variants={inputVariants} animate={focused === "email" ? "focus" : "blur"}
              >
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <input
                  type="email" name="email" placeholder="john@example.com"
                  value={fields.email} onChange={handleChange}
                  onFocus={() => setFocused("email")} onBlur={handleBlur}
                  autoComplete="email"
                />
              </motion.div>
              <AnimatePresence>
                {errors.email && touched.email && (
                  <motion.p className="field-error" variants={errorVariants} initial="hidden" animate="visible" exit="exit">
                    {errors.email}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Phone */}
            <motion.div className="field-group" variants={itemVariants}>
              <label className="field-label">Phone Number</label>
              <motion.div
                className={`input-wrap ${focused === "phone" ? "input-focused" : ""} ${errors.phone && touched.phone ? "input-error" : ""}`}
                variants={inputVariants} animate={focused === "phone" ? "focus" : "blur"}
              >
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.82 19.79 19.79 0 01.08 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </span>
                <input
                  type="tel" name="phone" placeholder="+91 98765 43210"
                  value={fields.phone} onChange={handleChange}
                  onFocus={() => setFocused("phone")} onBlur={handleBlur}
                  autoComplete="tel"
                />
              </motion.div>
              <AnimatePresence>
                {errors.phone && touched.phone && (
                  <motion.p className="field-error" variants={errorVariants} initial="hidden" animate="visible" exit="exit">
                    {errors.phone}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Password */}
            <motion.div className="field-group" variants={itemVariants}>
              <label className="field-label">Password</label>
              <motion.div
                className={`input-wrap ${focused === "password" ? "input-focused" : ""} ${errors.password && touched.password ? "input-error" : ""}`}
                variants={inputVariants} animate={focused === "password" ? "focus" : "blur"}
              >
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                </span>
                <input
                  type={showPass ? "text" : "password"} name="password" placeholder="Min. 8 characters"
                  value={fields.password} onChange={handleChange}
                  onFocus={() => setFocused("password")} onBlur={handleBlur}
                  autoComplete="new-password"
                />
                <button type="button" className="eye-btn" onClick={() => setShowPass(!showPass)} tabIndex={-1}>
                  <EyeIcon open={showPass} />
                </button>
              </motion.div>
              {fields.password && (
                <div className="strength-bar">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={`strength-seg ${i <= strength ? strengthClass : ""}`} />
                  ))}
                  <span className={`strength-label ${strengthClass}`}>{strengthLabel}</span>
                </div>
              )}
              <AnimatePresence>
                {errors.password && touched.password && (
                  <motion.p className="field-error" variants={errorVariants} initial="hidden" animate="visible" exit="exit">
                    {errors.password}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Confirm Password */}
            <motion.div className="field-group" variants={itemVariants}>
              <label className="field-label">Confirm Password</label>
              <motion.div
                className={`input-wrap ${focused === "confirmPassword" ? "input-focused" : ""} ${errors.confirmPassword && touched.confirmPassword ? "input-error" : ""}`}
                variants={inputVariants} animate={focused === "confirmPassword" ? "focus" : "blur"}
              >
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <input
                  type={showConfirm ? "text" : "password"} name="confirmPassword" placeholder="Repeat password"
                  value={fields.confirmPassword} onChange={handleChange}
                  onFocus={() => setFocused("confirmPassword")} onBlur={handleBlur}
                  autoComplete="new-password"
                />
                <button type="button" className="eye-btn" onClick={() => setShowConfirm(!showConfirm)} tabIndex={-1}>
                  <EyeIcon open={showConfirm} />
                </button>
              </motion.div>
              <AnimatePresence>
                {errors.confirmPassword && touched.confirmPassword && (
                  <motion.p className="field-error" variants={errorVariants} initial="hidden" animate="visible" exit="exit">
                    {errors.confirmPassword}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.button
              type="submit"
              className={`signup-btn ${loading ? "signup-btn--loading" : ""}`}
              variants={itemVariants}
              whileHover={!loading ? { scale: 1.02, boxShadow: "0 8px 30px rgba(196,160,100,0.45)" } : {}}
              whileTap={!loading ? { scale: 0.98 } : {}}
              disabled={loading}
            >
              {loading ? (
                <span className="loader-ring" />
              ) : (
                <>
                  <span>Create My Account</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </>
              )}
            </motion.button>
          </form>

          <motion.p className="signup-footer" variants={itemVariants}>
            Already have an account?{" "}
            <Link to="/login" className="signup-link">Sign In</Link>
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
}