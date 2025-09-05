import axios from "axios";
import { useEffect, useState } from "react";


function useAxios() {
    const [token,setToken]= useState(null);
    const [loading,setLoading] = useState(true);
    const [error,setErorr] = useState(null);

const login = async (email,password,)  => {
    setLoading(true);
    setErorr(null);

     try {
      const res = await axios.post(
        "https://reqres.in/api/login",
        { email, password },
        { headers: { "x-api-key": "reqres-free-v1" } }
      );
      setToken(res.data.token);
      return res.data.token;
} catch (err) {
    setErorr(err.response?.data?.error || err.message);
    return null;

} finally {
    setLoading(false);
}
}
return {login,token,loading,error};
}
export default useAxios;