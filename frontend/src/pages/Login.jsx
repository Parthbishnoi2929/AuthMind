import {Link, useNavigate} from "react-router-dom";
import { assets } from "../assets/assets";
import {useContext, useState} from "react";
import axios from "axios";
import {AppContext} from "../context/AppContext.jsx";
import {toast} from "react-toastify";

const Login = () => {
    const [isCreateAccount, setIsCreateAccount] = useState(false );
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const { backendURL, setIsLoggedIn, getUserData } = useContext(AppContext);
    const navigate = useNavigate();

    const onSubmitHandler = async(e)=>{
        e.preventDefault();
        axios.defaults.withCredentials = true;
        setLoading(true);
        try{
            if(isCreateAccount){//register
                const response =await axios.post(`${backendURL}/register`,{name, email, password});
                if(response.status === 201){
                    navigate("/");
                    toast.success("Account Created Successfully.");
                }else{
                    toast.error("Email already exists");
                }
            }else{
                const response= await axios.post(`${backendURL}/login`, {email, password});
                if(response.status === 200){
                    setIsCreateAccount(true);
                    getUserData();
                    navigate("/");
                }else{
                    toast.error("Email/Password incorrect");
                }
            }
        }catch(error){
            toast.error(error.response.data.message);
        }finally{
            setLoading(false);
        }
    }

    return (
        <div
            className="position-relative min-vh-100 d-flex justify-content-center align-items-center"
            style={{
                background: "linear-gradient(90deg, #6a5af9 0%, #8268f9)",
                border: "none"
            }}
        >
            {/* Top Left Logo */}
            <div
                style={{
                    position: "absolute",
                    top: "20px",
                    left: "30px",
                    display: "flex",
                    alignItems: "center"
                }}
            >
                <Link
                    to="/"
                    style={{
                        display: "flex",
                        gap: "2px",
                        alignItems: "center",
                        fontWeight: "bold",
                        fontSize: "18px",
                        textDecoration: "none"
                    }}
                >
                    <img src={assets.logo} alt="AuthMind Logo" width={52} height={52} />
                    <span className="fw-bold fs-4 text-light">AuthMind</span>
                </Link>
            </div>

            {/* Login Card */}
            <div
                className="card shadow-lg p-4 rounded-4 bg-white"
                style={{
                    width: "100%",
                    maxWidth: "400px",
                    border: "none"
                }}
            >
                <h2 className="text-center mb-4 fw-bold">{isCreateAccount ? "Create Account" : "Login"}</h2>

                <form onSubmit={onSubmitHandler}>
                    {
                        isCreateAccount && (
                            <div className="mb-3">
                                <label htmlFor="fullName" className="form-label fw-semibold">
                                    Full Name:
                                </label>
                                <input
                                    type="text"
                                    className="form-control py-2"
                                    id="fullname"
                                    placeholder="enter fullname"
                                    required
                                    onChange={(e) => setName(e.target.value)}
                                    value={name}
                                />
                            </div>
                        )
                    }
                    {/* Email */}
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label fw-semibold">
                            Email Id
                        </label>
                        <input
                            type="text"
                            className="form-control py-2"
                            id="email"
                            placeholder="enter email"
                            required
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label fw-semibold">
                            Password
                        </label>
                        <input
                            type="password"
                            className="form-control py-2"
                            id="password"
                            placeholder="*********"
                            required
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                        />
                    </div>

                    {/* Forgot Password */}
                    <div className="text-end mb-3">
                        <Link to="/reset-password" className="text-decoration-none text-primary fw-semibold">
                            Forgot password?
                        </Link>
                    </div>

                    {/* Button */}
                    <button className="btn btn-primary w-100 py-2 rounded-pill mt-2" disabled={loading} >
                        {loading ? "loading...": isCreateAccount? "Sign Up" : "Login"}
                    </button>
                </form>
                <div className="text-center mb-3">
                    <p className="mb-0">
                        {isCreateAccount ?
                            (<> Already have an account?{" "} <span onClick={()=> setIsCreateAccount(false)}
                                    className="text-decoration-underline" style={{cursor:"pointer"}}>
                            Login Here
                        </span></>
                            ): (<> Don't have an account?{" "} <span  onClick={()=> setIsCreateAccount(true)}
                                className="text-decoration-underline" style={{cursor:"pointer"}}>
                            Sign up
                        </span></>)}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
