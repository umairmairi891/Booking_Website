import { createContext, useContext } from "react";


export const authContext=createContext({
    userarr:{
        name:'',
        email:'',
        password:''
    },
    onlogin:()=>{},
    onsignup:()=>{},
    onlogout:()=>{}
})

export const authContextProvider=authContext.Provider

export function useAuth(){
    return useContext(authContext)
}