import { useState } from "react";
import { findUserByEmail, findUserByPhone, createUser } from "../storage";
import ProfileStep from "./ProfileStep";

// No real SMS / email is sent, so every verification code is this one.
const DEMO_OTP = "123456";

const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(phone);
const isStrongPassword = (pw) => pw.length >= 8 && /[a-z]/i.test(pw) && /\d/.test(pw);

// Sign in / sign up card shown on top of the landing page.
// mode:    "signin" or "signup" (only changes the wording; both find or create the account)
// onDone:  called with (user, isNewUser) once the person is logged in
// onClose: closes the card and goes back to the landing page
export default function AuthFlow({ mode, onDone, onClose }) {
  const [step, setStep] = useState("start");
  const [usePhone, setUsePhone] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");

  function goTo(nextStep) {
    setError("");
    setStep(nextStep);
  }

  // ---------- Step handlers ----------

  function handleStart() {
    if (usePhone) {
      if (!isValidPhone(phone)) return setError("Enter a valid 10-digit mobile number");
      return goTo("otp");
    }
    if (!isValidEmail(email)) return setError("Please enter a valid email address");
    setPassword("");
    goTo(findUserByEmail(email) ? "password" : "create");
  }

  function handleLogin() {
    const user = findUserByEmail(email);
    if (user.password !== password) return setError("Incorrect password. Try again or reset it.");
    onDone(user, false);
  }

  function handleCreatePassword() {
    if (!isStrongPassword(password)) return setError("Too weak. Use 8+ characters with letters and numbers.");
    goTo("otp");
  }

  function handleOtpChange(index, value) {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    setError("");
    if (value && index < 5) document.getElementById(`otp-${index + 1}`).focus();
  }

  function handleVerify() {
    if (otp.join("") !== DEMO_OTP) return setError("Incorrect code. Please try again.");

    // Mobile number that already has an account -> log straight in.
    if (usePhone && findUserByPhone(phone)) return onDone(findUserByPhone(phone), false);

    goTo("profile");
  }

  // Both email and mobile sign-ups end here.
  function handleProfileSaved(profile) {
    const user = createUser({
      email: usePhone ? "" : email.toLowerCase(),
      phone: usePhone ? phone : "",
      password: usePhone ? "" : password,
      ...profile,
    });
    onDone(user, true);
  }

  // ---------- Small reusable pieces ----------

  const backButton = (to) => <button className="link back" onClick={() => goTo(to)}>←</button>;

  const emailChip = (
    <div className="chip-row">
      {email}
      <button className="link bold" onClick={() => goTo("start")}>Edit</button>
    </div>
  );

  const passwordInput = (placeholder) => (
    <div className={error ? "input-wrap has-error" : "input-wrap"}>
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        value={password}
        onChange={(e) => { setPassword(e.target.value); setError(""); }}
      />
      <button className="link" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "🙈" : "👁"}</button>
    </div>
  );

  const errorText = error && <p className="error">{error}</p>;

  // ---------- Screens ----------

  let card;

  if (step === "start") {
    card = (
      <>
        <div className="logo-circle"><span className="logo-box" /></div>
        <h2 className="center">{mode === "signup" ? "Join Creators.app" : "Welcome to Creators.app"}</h2>
        <p className="muted center small">{mode === "signup" ? "Create your creator account." : "Please sign in or sign up below."}</p>

        <div className="label-row">
          <label>{usePhone ? "Mobile Number" : "Email"}</label>
          <button className="link small" onClick={() => { setUsePhone(!usePhone); setError(""); }}>
            {usePhone ? "✉ Use Email" : "📱 Use Mobile Number"}
          </button>
        </div>

        {usePhone ? (
          <div className={error ? "input-wrap has-error" : "input-wrap"}>
            <span className="muted">+91</span>
            <input
              placeholder="98765 43210"
              maxLength={10}
              value={phone}
              onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "")); setError(""); }}
            />
          </div>
        ) : (
          <input
            className={error ? "input has-error" : "input"}
            placeholder="you@email.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value.trim()); setError(""); }}
          />
        )}
        {errorText}

        <button className="btn primary full" disabled={usePhone ? !phone : !email} onClick={handleStart}>
          {usePhone ? "Send OTP" : "Continue with Email"}
        </button>

        <hr />
        <button className="btn outline full" disabled title="Needs a real Google login, not part of this demo">
          <b className="g">G</b> Sign in with Google
        </button>
        <button className="btn outline full" disabled title="Needs a real Apple login, not part of this demo"> Sign in with Apple</button>
      </>
    );
  }

  if (step === "password") {
    card = (
      <>
        {backButton("start")}
        {emailChip}
        <h4>Enter your password</h4>
        <p className="muted small">Welcome back! Enter your password to continue.</p>
        {passwordInput("Enter your password")}
        {errorText}
        <div className="right">
          <button className="link bold small" onClick={() => goTo("forgot")}>Forgot password?</button>
        </div>
        <button className="btn primary full" disabled={!password} onClick={handleLogin}>Log In</button>
      </>
    );
  }

  if (step === "create") {
    card = (
      <>
        {backButton("start")}
        {emailChip}
        <h4>Create a password</h4>
        <p className="muted small">You're creating a new Creators.app account.</p>
        {passwordInput("Create a password")}
        {errorText || <p className="muted tiny">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>}
        <button className="btn primary full" disabled={!password} onClick={handleCreatePassword}>Create Account</button>
      </>
    );
  }

  if (step === "forgot") {
    card = (
      <>
        {backButton("password")}
        <h4>Reset your password</h4>
        <p className="muted small">Enter your email and we'll send you a link to reset your password.</p>
        <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn primary full" onClick={() => goTo("inbox")}>Send reset link</button>
      </>
    );
  }

  if (step === "inbox") {
    card = (
      <>
        <div className="logo-circle">✉</div>
        <h2 className="center">Check your inbox</h2>
        <p className="muted center small">We sent a password reset link to <b>{email}</b>.</p>
        <button className="btn primary full" onClick={() => goTo("password")}>Back to Log In</button>
        <p className="muted center small">
          Didn't get it? <button className="link bold" onClick={() => goTo("forgot")}>Resend link</button>
        </p>
      </>
    );
  }

  if (step === "otp") {
    card = (
      <>
        {backButton(usePhone ? "start" : "create")}
        <h4>Enter verification code</h4>
        <p className="muted small">We sent a 6-digit code to {usePhone ? `+91 ${phone}` : email}.</p>
        <div className="otp-row">
          {otp.map((digit, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              className={error ? "otp has-error" : "otp"}
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(i, e.target.value)}
            />
          ))}
        </div>
        {errorText}
        <p className="muted center tiny">Demo code: <b>{DEMO_OTP}</b> · Didn't get a code? Resend in 0:30</p>
        <button className="btn primary full" disabled={otp.join("").length < 6} onClick={handleVerify}>Verify</button>
      </>
    );
  }

  if (step === "profile") {
    card = <ProfileStep onSave={handleProfileSaved} />;
  }

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-card" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn close" onClick={onClose}>✕</button>
        {card}
      </div>
    </div>
  );
}
