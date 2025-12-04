// import {createContext, useEffect, useState} from "react";
// import AppConstants from "../util/constant.js";
// import {toast} from "react-toastify";
// import axios from "axios";
// export const AppContext= createContext();
//
// export const AppProvider = (props) => {
//     axios.defaults.withCredentials = true;
//     const backendURL = AppConstants.BACKEND_URL;
//     const [isloggedIn, setIsloggedIn] = useState(false);
//     const [userData, setUserData] = useState(false);
//
//
//     // const getUserData = async () => {
//     //     try{
//     //         const response= await axios.get(backendURL + "/profile",{withCredentials: true});
//     //         if(response.status === 200){
//     //             setUserData(response.data);
//     //         }else{
//     //             toast.error("Unable to retrieve profile");
//     //         }
//     //     }catch(error){
//     //         toast.error(error.message);
//     //     }
//     // }
//     const getUserData = async () => {
//         try {
//             const response = await axios.get(backendURL + "/profile", {
//                 withCredentials: true,
//             });
//
//             setUserData(response.data);
//             setIsLogedIn(true);
//
//         } catch (error) {
//             // 401 (Unauthorized) = user not logged in, NOT an error
//             if (error.response && error.response.status === 401) {
//                 setUserData(null);
//                 setIsloggedIn(false);
//                 return; // ❗ IMPORTANT: Do not show any error
//             }
//
//             // Only show toast on real server errors (500, 404, etc.)
//             toast.error(error.response?.data?.message || error.message);
//         }
//     };
//
//     const getAuthState = async () => {
//         try{
//             const response = await axios.get(backendURL + "/is-authenticated");
//             if(response.status === 200 && response.data==true){
//                 setIsloggedIn(true);
//                 await getUserData();
//             }else{
//                 isloggedIn(false);
//             }
//         }catch(error){
//             console.error(error);
//         }
//     }
//     useEffect(() => {
//         getAuthState();
//     }, [])
//
//     const contextValue ={
//         backendURL,
//         isloggedIn,setIsloggedIn,
//         userData,setUserData,
//         getUserData
//     }
//     return(
//         <AppContext.Provider value={contextValue}>
//             {props.children}
//         </AppContext.Provider>
//     )
// };

import { createContext, useEffect, useState } from "react";
import AppConstants from "../util/constant.js";
import { toast } from "react-toastify";
import axios from "axios";

export const AppContext = createContext();

export const AppProvider = (props) => {

    axios.defaults.withCredentials = true;

    const backendURL = AppConstants.BACKEND_URL;

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState(null);

    // ---------------------------
    // Fetch profile data safely
    // ---------------------------
    const getUserData = async () => {
        try {
            const response = await axios.get(backendURL + "/profile", {
                withCredentials: true,
            });

            setUserData(response.data);
            setIsLoggedIn(true);

        } catch (error) {
            // 401 = Not logged in, normal case
            if (error.response && error.response.status === 401) {
                setUserData(null);
                setIsLoggedIn(false);
                return;
            }

            // Show only real server errors
            toast.error(error.response?.data?.message || error.message);
        }
    };

    // ---------------------------
    // Check if user is authenticated using backend /is-authenticated
    // ---------------------------
    const getAuthState = async () => {
        try {
            const response = await axios.get(backendURL + "/is-authenticated", {
                withCredentials: true,
            });

            if (response.status === 200 && response.data === true) {
                setIsLoggedIn(true);
                await getUserData();
            } else {
                setIsLoggedIn(false);
                setUserData(null);
            }

        } catch (error) {
            console.error("Auth check error:", error);
            setIsLoggedIn(false);
            setUserData(null);
        }
    };

    useEffect(() => {
        getAuthState();
    }, []);

    const contextValue = {
        backendURL,
        isLoggedIn,
        setIsLoggedIn,
        userData,
        setUserData,
        getUserData
    };

    return (
        <AppContext.Provider value={contextValue}>
            {props.children}
        </AppContext.Provider>
    );
};
