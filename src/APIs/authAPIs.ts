import { apiConnector } from "./APIConnector";
import { AllAPIs } from "./APIs";

// authAPIs.ts
const baseURL = import.meta.env.VITE_API_URL;
export const refreshTokenURL = `${baseURL}/auth/refresh`;

export const loginAPICall = async (email: string, password: string) => {
  try {
    const response :any= await apiConnector({
      method: "POST",
      url: AllAPIs.loginAPI,
      data: {
        email,
        password,
      },
    });
    
    const expiresIn = 60 * 60 * 1000; // 1 hour in milliseconds
    const expiryTime = Date.now() + expiresIn; // current time + 1 hour 

    console.log("LOGIN API RESPONSE............", response);
    
    localStorage.setItem("userId", response.user.id);
    localStorage.setItem("access_token", response.accessToken);
    localStorage.setItem("refresh_token", response.refreshToken);
    localStorage.setItem("tokenExpiry", expiryTime.toString());

    return response; 
  } catch (error) {
    console.error("LOGIN API ERROR............", error);
    console.log("error", error);
    return { success: false };
  }
};

export const signupAPICall = async (name: string, email: string, password: string) => {
  try {
    const response:any = await apiConnector({
      method: "POST",
      url: AllAPIs.signupAPI,
      data: {
        name,
        email,
        password,
      },
    });
    
    const expiresIn = 60 * 60 * 1000; // 1 hour in milliseconds
    const expiryTime = Date.now() + expiresIn; // current time + 1 hour 

    console.log("SIGNUP API RESPONSE............", response);
    
    localStorage.setItem("userId", response.user.id);
    localStorage.setItem("access_token", response.accessToken);
    localStorage.setItem("refresh_token", response.refreshToken);
    localStorage.setItem("tokenExpiry", expiryTime.toString());

    return response;
  } catch (error) {
    console.error("SIGNUP API ERROR............", error);
    console.log("error", error);
    return { success: false };
  }
};