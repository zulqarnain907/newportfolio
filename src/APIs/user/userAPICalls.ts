import { apiConnector } from "../APIConnector"
import { BASE_URL } from "../APIs"
const userId = localStorage.getItem("userId")
const getuserurl =`${BASE_URL}/users/${userId}`
console.log("api url i am calling",getuserurl);


export const getUserById = async () => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await apiConnector(
      "GET",
      getuserurl,
      undefined,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    return response;
  } catch (error) {
    console.log("Error fetching user:", error);
    throw error;
  }
};