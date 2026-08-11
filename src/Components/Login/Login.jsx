// import { FaStore, FaEye ,FaEyeSlash } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { useState } from "react";

// import { toast } from "react-toastify";
// import authService from "../../Services/authServices";

// export default function Login() {
//     const navigate = useNavigate();
//      const [showPassword, setShowPassword] =
//     useState(false);

//   const [loading, setLoading] =
//     useState(false);

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });


//   const handleChange = (e) => {
//     setForm((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!form.email || !form.password) {
//       toast.warning("Email dan Password wajib diisi.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const { error } = await authService.login(
//         form.email,
//         form.password
//       );

//       if (error) {
//         toast.error(error.message);
//         return;
//       }

//       toast.success("Login berhasil.");

//       navigate("/dashboard", {
//         replace: true,
//       });

//     } catch (err) {
//       toast.error(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <div
//       className="
//       min-h-screen
//       flex
//       items-center
//       justify-center
//       bg-gradient-to-br
//       from-slate-900
//       via-indigo-900
//       to-slate-900
//       px-4
//       "
//     >
//       <div
//         className="
//         w-full
//         max-w-md

//         rounded-3xl

//         bg-white/10
//         backdrop-blur-xl

//         border
//         border-white/20

//         shadow-2xl

//         p-8

//         xs:p-5
//         xe:p-6
//         sm:p-8
//         "
//       >
//         {/* Logo */}
//         <div className="flex justify-center">
//           <div
//             className="
//             w-20
//             h-20

//             rounded-full

//             bg-white/20

//             flex
//             items-center
//             justify-center
//             "
//           >
//             <FaStore className="text-4xl text-white" />
//           </div>
//         </div>

//         {/* Title */}

//         <h1
//           className="
//           mt-6
//           text-center

//           font-bold

//           text-white

//           text-3xl

//           xs:text-2xl
//           "
//         >
//           Kasir App
//         </h1>

//         {/* <p
//           className="
//           mt-2

//           text-center

//           text-gray-300

//           text-sm
//           "
//         >
//           Login sebagai Admin
//         </p> */}

//         {/* Form */}

//         <form 
        
//           onSubmit={handleLogin}
//           className="mt-8 space-y-5">
//           <div>
//             <label className="text-white font-medium">
//               Email 
//             </label>

//             <input
//               type="text"
//                name="email"
//               value={form.email}
//               onChange={handleChange}
//               placeholder="Masukkan Email atau Username"
//               className="
//               mt-2

//               w-full

//               rounded-xl

//               bg-white/10

//               border

//               border-white/20

//               px-4

//               py-3

//               text-white

//               placeholder:text-gray-300

//               outline-none

//               focus:border-cyan-400
//               "
//             />
//           </div>

//           <div>
//             <label className="text-white font-medium">
//               Password
//             </label>

//             <div className="relative mt-2">
//               <input
//                 type={
//                   showPassword
//                     ? "text"
//                     : "password"
//                 }
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 placeholder="Masukkan Password"
//                 className="
//                 w-full
//                 rounded-xl
//                 bg-white/10
//                 border
//                 border-white/20
//                 px-4
//                 py-3
//                 pr-12
//                 text-white
//                 placeholder:text-gray-300
//                 outline-none
//                 focus:border-cyan-400
//                 "
//               />

//               <button
//                 type="button"
//                 onClick={() =>
//                   setShowPassword(!showPassword)
//                 }
//                 className="
//                 absolute
//                 right-4
//                 top-1/2
//                 -translate-y-1/2
//                 text-gray-300
//                 "
//               >
//                 {showPassword ? (
//                   <FaEyeSlash />
//                 ) : (
//                   <FaEye />
//                 )}
//               </button>
//               {/* <input
//                 type="password"
//                 placeholder="Masukkan Password"
//                 className="
//                 w-full

//                 rounded-xl

//                 bg-white/10

//                 border

//                 border-white/20

//                 px-4

//                 py-3

//                 pr-12

//                 text-white

//                 placeholder:text-gray-300

//                 outline-none

//                 focus:border-cyan-400
//                 "
//               />

//               <FaEye
//                 className="
//                 absolute

//                 right-4

//                 top-1/2

//                 -translate-y-1/2

//                 text-gray-300

//                 cursor-pointer
//                 "
//               /> */}
//             </div>
//           </div>

//           {/* <button
//            type="button"
//             onClick={() => navigate("/dashboard")}
//             className="
//             w-full

//             rounded-xl

//             bg-cyan-500

//             py-3

//             font-semibold

//             text-white

//             hover:bg-cyan-600

//             duration-300
//             "
//           >
//             Login
//           </button> */}
//            <button
//             type="submit"
//             disabled={loading}
//             className="
//             w-full
//             rounded-xl
//             bg-cyan-500
//             py-3
//             font-semibold
//             text-white
//             hover:bg-cyan-600
//             duration-300
//             disabled:opacity-60
//             "
//           >
//             {loading
//               ? "Loading..."
//               : "Login"}
//           </button>
//         </form>

//         <p
//           className="
//           mt-6

//           text-center

//           text-xs

//           text-gray-300
//           "
//         >
//           © 2026 Kasir App • Inventory Management
//         </p>
//       </div>
//     </div>
//   );
// }

import { FaStore, FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../../Context/AuthContext";

export default function Login() {
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      toast.warning("Email dan Password wajib diisi.");
      return;
    }

    try {
      setLoading(true);

      await login(form.email, form.password);

    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gradient-to-br
      from-slate-900
      via-indigo-900
      to-slate-900
      px-4
      "
    >
      <div
        className="
        w-full
        max-w-md
        rounded-3xl
        bg-white/10
        backdrop-blur-xl
        border
        border-white/20
        shadow-2xl
        p-8
        xs:p-5
        xe:p-6
        sm:p-8
        "
      >
        {/* Logo */}
        <div className="flex justify-center">
          <div
            className="
            w-20
            h-20
            rounded-full
            bg-white/20
            flex
            items-center
            justify-center
            "
          >
            <FaStore className="text-4xl text-white" />
          </div>
        </div>

        {/* Title */}
        <h1
          className="
          mt-6
          text-center
          font-bold
          text-white
          text-3xl
          xs:text-2xl
          "
        >
          Kasir App
        </h1>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5"
        >
          {/* Email */}
          <div>
            <label className="text-white font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              placeholder="Masukkan Email"
              className="
              mt-2
              w-full
              rounded-xl
              bg-white/10
              border
              border-white/20
              px-4
              py-3
              text-white
              placeholder:text-gray-300
              outline-none
              focus:border-cyan-400
              "
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-white font-medium">
              Password
            </label>

            <div className="relative mt-2">
              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                placeholder="Masukkan Password"
                className="
                w-full
                rounded-xl
                bg-white/10
                border
                border-white/20
                px-4
                py-3
                pr-12
                text-white
                placeholder:text-gray-300
                outline-none
                focus:border-cyan-400
                "
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-gray-300
                "
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="
            w-full
            rounded-xl
            bg-cyan-500
            py-3
            font-semibold
            text-white
            hover:bg-cyan-600
            duration-300
            disabled:opacity-60
            disabled:cursor-not-allowed
            "
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>

        <p
          className="
          mt-6
          text-center
          text-xs
          text-gray-300
          "
        >
          © 2026 Kasir App • By Awang Darmawan
        </p>
      </div>
    </div>
  );
}