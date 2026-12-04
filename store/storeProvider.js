'use client'

import { Provider, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import Cookies from 'js-cookie';
import { restoreSession } from './authSlice';
import { store } from './store';

function SessionRestorer({ children }) {
    const dispatch = useDispatch();

    useEffect(()=>{
        let user=null;
        const raw=Cookies.get("user")
            if(raw){
                try{
                    user=JSON.parse(raw)
                }catch{
                    Cookies.remove("user")
                }
            }
            dispatch(restoreSession(user))

    },[dispatch])
   
    return children;
}

export default function StoreProvider({children}){
   return(
    <Provider store={store}>
       <SessionRestorer>{children}</SessionRestorer>
    </Provider>
   )
}