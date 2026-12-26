import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TokenContext } from "../context/TokenContext";
import { useQueryClient } from "@tanstack/react-query";






export default function UseLogout() {
    const navigate = useNavigate();
    const { setToken } = useContext(TokenContext);
    const query = useQueryClient();

   function logOut(){
    localStorage.removeItem('userToken')
    setToken(null)
    navigate('/auth/login')
    query.removeQueries({queryKey:['userData']})

}

return logOut ;
}
