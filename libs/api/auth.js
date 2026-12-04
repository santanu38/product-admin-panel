
import api from "@/libs/axios";
export async function loginRequest(username,password){
    const {data}=await api.post('/auth/login',{
       username,
       password,
       expiresIn: 30
    })
    return data
}