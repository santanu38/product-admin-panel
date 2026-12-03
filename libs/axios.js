import axios from 'axios';
import Cookies from 'js-cookie';

const BASE_URL="https://dummyjson.com";

// instance:use for all api calls

const api=axios.create({baseURL: BASE_URL,timeout:10000});

//a second instance with no inceptors ,the refresh call must be use this one,
//otherwise  a falling refresh would tigger the inceptor again ,forever

const bareApi=axios.create({baseURL: BASE_URL,timeout:10000});

//request inceptor :attach the access token to every outgoing request
api.interceptors.request.use((config)=>{
    const token=Cookies.get("token");
    if(token){
        config.headers.Authorization=`Bearer ${token}`;
    }
    return config;
})

//if 5 requst fall with 401 at the same moment ,we want one refresh call
//not 5 :this variable will holds the refresh that is currnetly in progress

let refreshPromise=null;

function refreshAccessToken(){
    if(!refreshPromise){
       refreshPromise=bareApi.post("/auth/refresh",{
        refreshToken:Cookies.get("refreshToken"),
        expiresInMins:60
       }).then(({data})=>{
          const newToken=data.accessToken || data.token;
          Cookies.set("token",newToken,{expires: 1/24,sameSite:"Lax"})
          if(data.refreshToken){
            Cookies.set("refreshToken",data.refreshToken,{expires: 7,sameSite:"Lax"})
          }
          return newToken;
       }).finally(()=>{
         refreshPromise=null;
       });
    }
    return refreshPromise;
}

function forceLogout(){
    Cookies.remove("token");
    Cookies.remove("refreshToken");
    Cookies.remove("user");
    if(typeof window !== "undefined") window.location.href="/login";
}

// RESPONSE interceptor: handle errors in one place.

api.interceptors.response.use(
  (response) => response, // success: pass through untouched
  async (error) => {
    // A request cancelled on purpose 
    if (axios.isCancel(error)) return Promise.reject(error);

    const originalRequest = error.config;
    const status = error.response?.status;
    const isAuthCall = originalRequest?.url?.includes("/auth/");

    // Expired token: refresh once, then retry the same request.
    // _retry stops an endless loop if the retry also fails.
    if (status === 401 && !isAuthCall && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const newToken = await refreshAccessToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch {
        forceLogout();
        return Promise.reject({ message: "Session expired. Please log in again.", status: 401 });
      }
    }

    // Every other error becomes the same simple shape: { message, status }.
    const message = error.response
      ? error.response.data?.message || "Something went wrong. Please try again."
      : "Network error. Please check your connection and try again.";

    return Promise.reject({ message, status: status || null });
  }
);

export default api;