

import { apiConnector } from "./APIConnector";
import { AllAPIs } from "./APIs";



export const loginAPICall = async (email: string, password: string) => {
  try {
    const response = await apiConnector("POST", AllAPIs.loginAPI, {
      email,
      password,
    });
    const expiresIn = 60 * 60 * 1000; // 1 hour in milliseconds
    const expiryTime = Date.now() + expiresIn; // current time + 1 hour 

    console.log("LOGIN API RESPONSE............", response);
 localStorage.setItem("userId", response.data.user.id);
    localStorage.setItem("accessToken", response.data.accessToken);
    // localStorage.setItem("refreshToken", response.refreshToken);
    localStorage.setItem("tokenExpiry", expiryTime.toString());


    return response; 
  } catch (error) {
    console.error("LOGIN API ERROR............", error);
    console.log("error",error);
    return { success: false };
  }
};
export const signupAPICall = async (name:string,email: string, password: string) => {
  try {
    const response = await apiConnector("POST", AllAPIs.signupAPI, {
        name,
      email,
      password,
    });
    const expiresIn = 60 * 60 * 1000; // 1 hour in milliseconds
    const expiryTime = Date.now() + expiresIn; // current time + 1 hour 

    console.log("LOGIN API RESPONSE............", response);
    // localStorage.setItem("sigUpuserData", response?.data);
    localStorage.setItem("userId", response.data.user.id);
    localStorage.setItem("accessToken", response.data.accessToken);
    // localStorage.setItem("refreshToken", response.refreshToken);
    localStorage.setItem("tokenExpiry", expiryTime.toString());


    return response
  } catch (error) {
    console.error("LOGIN API ERROR............", error);
    console.log("error",error);
    return { success: false };
  }
};