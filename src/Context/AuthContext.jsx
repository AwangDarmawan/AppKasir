// import {
//   createContext,
//   useContext,
//   useEffect,
//   useState,
// } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import authService from "../Services/authServices";

// const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const navigate = useNavigate();

//   const [session, setSession] = useState(null);

//   const [profile, setProfile] = useState(null);

//   const [loading, setLoading] = useState(true);

//   // Ambil profile admin
//   const refreshProfile = async () => {
//     try {
//       const data = await authService.getProfile();

//       setProfile(data);
//     } catch (err) {
//       console.log(err);
//       setProfile(null);
//     }
//   };

  



//   // Cek login pertama kali
//   useEffect(() => {
//     const init = async () => {
//       try {
//         setLoading(true);

//         const {
//           data: { session },
//         } = await authService.getSession();

//         setSession(session);

//         if (session) {
//           await refreshProfile();
//         }
//       } catch (err) {
//         console.log(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     init();

//     const {
//       data: { subscription },
//     } = authService.onAuthStateChange(
//       async (event, session) => {
//         setSession(session);

//         if (session) {
//           await refreshProfile();
//         } else {
//           setProfile(null);
//         }
//       }
//     );

//     return () => subscription.unsubscribe();
//   }, []);

//   // Login
//   const login = async (email, password) => {
//     const { data, error } = await authService.login(
//       email,
//       password
//     );

//     if (error) {
//       toast.error(error.message);
//       return false;
//     }

//     setSession(data.session);

//     await refreshProfile();

//     toast.success("Login Berhasil");

//     navigate("/dashboard");

//     return true;
//   };


  

//   // Logout
//   const logout = async () => {
//     const { error } = await authService.logout();

//     if (error) {
//       toast.error(error.message);
//       return;
//     }

//     setSession(null);

//     setProfile(null);

//     toast.success("Logout Berhasil");

//     navigate("/");
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         session,
//         profile,
//         loading,
//         login,
//         logout,
//         refreshProfile,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => useContext(AuthContext);
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import authService from "../Services/authServices";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // ==========================
  // Refresh Profile
  // ==========================
  const refreshProfile = async () => {
    try {
      const data = await authService.getProfile();
      setProfile(data);
    } catch (err) {
      console.log(err);
      setProfile(null);
    }
  };

  // ==========================
  // Update Profile
  // ==========================
  const updateProfile = async (payload) => {
  try {
    setLoading(true);

    await authService.updateProfile(payload);

    await refreshProfile();

    toast.success("Profile berhasil diperbarui");

    return true;
  } catch (err) {
    toast.error(err.message);
    return false;
  } finally {
    setLoading(false);
  }
};

  // ==========================
  // Init Auth
  // ==========================
  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);

        const {
          data: { session },
        } = await authService.getSession();

        setSession(session);

        if (session) {
          await refreshProfile();
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    init();

    const {
      data: { subscription },
    } = authService.onAuthStateChange(
      async (_, session) => {
        setSession(session);

        if (session) {
          await refreshProfile();
        } else {
          setProfile(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  // ==========================
  // Login
  // ==========================
  const login = async (
    email,
    password
  ) => {
    const { data, error } =
      await authService.login(
        email,
        password
      );

    if (error) {
      toast.error(error.message);
      return false;
    }

    setSession(data.session);

    await refreshProfile();

    toast.success("Login Berhasil");

    navigate("/dashboard", {
      replace: true,
    });

    return true;
  };

  // ==========================
  // Logout
  // ==========================
  const logout = async () => {
    const { error } =
      await authService.logout();

    if (error) {
      toast.error(error.message);
      return;
    }

    setSession(null);
    setProfile(null);

    toast.success("Logout Berhasil");

    navigate("/", {
      replace: true,
    });
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        profile,
        loading,

        login,
        logout,

        refreshProfile,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthContext);