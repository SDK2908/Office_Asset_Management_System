import {
  createContext,
  useState,
  useContext,
} from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(
        localStorage.getItem("token") || ""
    );

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    );

    // LOGIN FUNCTION
    // LOGIN FUNCTION
const login = (userData) => {

    setToken(userData.token);

    setUser(userData);

    localStorage.setItem(
        "token",
        userData.token
    );

    localStorage.setItem(
        "user",
        JSON.stringify(userData)
    );

    // SAVE USER ID
    localStorage.setItem(
        "userId",
        userData._id
    );
};

    // LOGOUT FUNCTION
 const logout = () => {

    setToken("");

    setUser(null);

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    localStorage.removeItem("userId");
};

    return (

        <AuthContext.Provider
            value={{
                token,
                user,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () =>
  useContext(AuthContext);

export default AuthProvider;