import {createAsyncThunk,createSlice} from '@reduxjs/toolkit'
import {loginRequest} from '@/libs/api/auth'
import Cookies from 'js-cookie'

// thunk:asunc login,cookes are set here ,not in reducer
export const login=createAsyncThunk(
    'auth/login',
    async({username,password},{rejectWithValue})=>{
        try{
            const data=await loginRequest(username,password)
            
            const userData={
                id:data.id,
                username:data.username,
                email:data.email,
                firstName:data.firstName,
                lastName:data.lastName,
                image:data.image
            }

            Cookies.set("token",data.accessToken,{expires:1/24,sameSite:"lax"})
            Cookies.set("refreshToken",data.refreshToken,{expires:7,sameSite:"lax"})
            Cookies.set("user",JSON.stringify(userData),{expires:7,sameSite:"lax"})

            return userData;

        }catch(err){
            return rejectWithValue(err.message || "invslid username or password")
        }

    }

);

const authSlice=createSlice({
    name:"auth",
    initialState:{
        user:null,
        isLoading:true,
        isSubmitting:false,
        error:null
    },
    reducers:{
        restoreSession:(state,action)=>{
            state.user=action.payload,
            state.isLoading=false
        },
        clearUser:(state)=>{
            state.user=null,
            state.error=null
        }
    },
    //thunk's three states are handled in extraReducers
    extraReducers:(builder)=>{
        builder
        .addCase(login.pending,(state)=>{
            state.isSubmitting=true
            state.error=null
        })
        .addCase(login.fulfilled,(state,action)=>{
            state.isSubmitting=false,
            state.user=action.payload
        })
        .addCase(login.rejected,(state,action)=>{
            state.isSubmitting=false,
            state.error=action.payload
        })
    }
})

const {clearUser}=authSlice.actions
export const {restoreSession}=authSlice.actions

//plain thunk for logout,cookies are cleared here
export const logout=()=>async(dispatch)=>{
    Cookies.remove("token")
    Cookies.remove("refreshToken")
    Cookies.remove("user")
    dispatch(clearUser())
}

export default authSlice.reducer
