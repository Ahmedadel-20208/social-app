import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { UserDataType } from "../types/auth.type";
import { TokenContext } from "./TokenContext";
import { getUserProfile } from "../services/Auth.service";
import { useQuery } from "@tanstack/react-query";


type UserDataContextType ={
    UserData : UserDataType|null ,
}


export const UserDataContext = createContext<UserDataContextType>({
    UserData:null,
});

export function UserDataProvider({children}:{children : ReactNode}){
    const {userToken} = useContext(TokenContext);

    const {data:UserData} = useQuery({
        queryKey:['userData'],
        queryFn: ()=> getUserProfile(userToken!),
        enabled:!!userToken,
        select : (data) => data?.data?.user
    })
    
    

    return <UserDataContext.Provider value={ {UserData }}>
        {children}

    </UserDataContext.Provider>
}