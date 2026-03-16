import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { AuthDataContext } from "./AuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
  userData: IUser | undefined;
  setUserData: React.Dispatch<React.SetStateAction<IUser | undefined>>;
  getCurrentUser: () => Promise<void>;
}
type Props = {
  children: ReactNode;
};
export const userDataContext = createContext<AuthContextType | null>(null);

function UserContext({ children }: Props) {
    const navigate = useNavigate();
  const [userData, setUserData] = useState<IUser | undefined>();
  const { serverUrl } = useContext(AuthDataContext);
  


  const getCurrentUser = async () => {
    try {
        const response = await axios.get<IGetUser>(serverUrl + "user/user-info", {
          withCredentials: true,
        });
        toast.success(response.data.message)
        setUserData(response.data.user)
        navigate('/')     
    } catch (error) {
        setUserData(undefined)
        toast.error('login again sumething went worng')
    }
  };
  useEffect(()=>{
    getCurrentUser();
  },[])

  const value = {
    userData,
    setUserData,
    getCurrentUser
  };
  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
}

export default UserContext;
