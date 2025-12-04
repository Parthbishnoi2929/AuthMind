import { assets } from "../assets/assets.js";
import { useContext, useRef, useState } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const ResetPassword = () => {
    const inputRef = useRef([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [isEmailSent, setIsEmailSent] = useState(false);
    const [otp, setOtp] = useState("");
    const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);

    const { getUserData, isLoggedIn, userData, backendURL } = useContext(AppContext);
    axios.defaults.withCredentials = true;

    const handleChange = (e, index) => {
        const value = e.target.value.replace(/\D/, "");
        e.target.value = value;

        if (value && index < 5) {
            inputRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !e.target.value && index > 0) {
            inputRef.current[index - 1].focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();

        const paste = e.clipboardData.getData("text").slice(0, 6).split("");

        paste.forEach((digit, i) => {
            if (inputRef.current[i]) {
                inputRef.current[i].value = digit;
            }
        });
    };

    const onSubmitEmail = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post(backendURL + "/send-reset-otp?email=" + email);
            if (response.status === 200) {
                toast.success("Password reset OTP sent successfully.");
                setIsEmailSent(true);
            } else {
                toast.error("Something went wrong. Please try again later.");
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = () => {
        const otp = inputRef.current.map((input) => input.value).join("");
        if (otp.length !== 6) {
            toast.error("Please enter all 6 digits of OTP.");
            return;
        }
        setOtp(otp);
        setIsOtpSubmitted(true);
    };

    const onSubmitNewPassword = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post(backendURL + "/reset-password", { email, otp, newPassword });
            if (response.status === 200) {
                toast.success("Password reset successfully.");
                navigate("/login");
            } else {
                toast.error("Something went wrong. Please try again later.");
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="email-verify-container d-flex align-items-center justify-content-center vh-100 position-relative"
            style={{
                background: "linear-gradient(135deg, #6a5af9, #8268f9)",
                border: "none",
            }}
        >
            <Link
                to="/"
                className="position-absolute top-0 start-0 p-4 d-flex align-items-center gap-2 text-decoration-none"
            >
                <img src={assets.logo} alt="logo" height={52} width={52} />
                <span className="fs-4 fw-semibold text-light">AuthMind</span>
            </Link>

            {/* Email Screen */}
            {!isEmailSent && (
                <div
                    className="rounded-4 p-5 text-center shadow-lg"
                    style={{
                        width: "100%",
                        maxWidth: "420px",
                        background: "#fff7ed",
                        color: "#333",
                        border: "1px solid #f1e2d0",
                    }}
                >
                    <h3 className="mb-3 fw-bold">Reset Password</h3>
                    <p className="mb-4 text-muted">
                        Enter your registered email address.
                    </p>

                    <form onSubmit={onSubmitEmail}>
                        <div className="mb-4 text-start">
                            <label className="mb-2 fw-semibold">Email Address</label>
                            <div className="input-group rounded-pill border shadow-sm">
                                <span className="input-group-text bg-transparent border-0 ps-4 text-secondary">
                                    <i className="bi bi-envelope-fill"></i>
                                </span>

                                <input
                                    type="email"
                                    className="form-control bg-transparent border-0 ps-1 pe-4 rounded-end text-dark"
                                    placeholder="Enter your email"
                                    style={{ height: "50px" }}
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-2"
                            disabled={loading}
                        >
                            {loading ? "Loading..." : "Submit"}
                        </button>
                    </form>
                </div>
            )}

            {/* OTP Screen */}
            {!isOtpSubmitted && isEmailSent && (
                <div
                    className="p-5 rounded-4 shadow-lg"
                    style={{
                        width: "400px",
                        background: "#ffffff",
                        border: "1px solid #f1e2d0",
                        color: "#333",
                    }}
                >
                    <h4 className="text-center fw-bold mb-2">Verify Your Email</h4>

                    <p className="text-center text-secondary mb-4">
                        Enter the 6-digit code sent to your email.
                    </p>

                    <div className="d-flex justify-content-center gap-2 mb-4">
                        {[...Array(6)].map((_, i) => (
                            <input
                                key={i}
                                type="text"
                                maxLength={1}
                                className="form-control text-center fs-4 otp-input shadow-sm"
                                ref={(el) => (inputRef.current[i] = el)}
                                onChange={(e) => handleChange(e, i)}
                                onKeyDown={(e) => handleKeyDown(e, i)}
                                onPaste={handlePaste}
                                style={{
                                    width: "48px",
                                    height: "56px",
                                    borderRadius: "10px",
                                    border: "1px solid #e8d7c5",
                                    background: "white",
                                    color: "#333",
                                }}
                            />
                        ))}
                    </div>

                    <button
                        className="btn btn-primary w-100 fw-semibold fs-5 py-2 shadow-sm"
                        disabled={loading}
                        onClick={handleVerify}
                    >
                        {loading ? "Verifying..." : "Verify Email"}
                    </button>
                </div>
            )}

            {/* New Password Screen */}
            {isOtpSubmitted && isEmailSent && (
                <div
                    className="rounded-4 p-5 text-center shadow-lg"
                    style={{
                        width: "100%",
                        maxWidth: "420px",
                        background: "#ffffff",
                        border: "1px solid #f1e2d0",
                    }}
                >
                    <h4 className="fw-bold">New Password</h4>
                    <p className="mb-4 text-muted">Enter your new password below.</p>

                    <form onSubmit={onSubmitNewPassword}>
                        <div className="input-group mb-4 rounded-pill border shadow-sm bg-white">
                            <span className="input-group-text bg-transparent border-0 ps-4">
                                <i className="bi bi-person-fill-lock"></i>
                            </span>

                            <input
                                type="password"
                                className="form-control bg-transparent border-0 ps-1 pe-4 rounded-end"
                                placeholder="********"
                                style={{ height: "50px" }}
                                onChange={(e) => setNewPassword(e.target.value)}
                                value={newPassword}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
                            {loading ? "Loading..." : "Submit"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default ResetPassword;
