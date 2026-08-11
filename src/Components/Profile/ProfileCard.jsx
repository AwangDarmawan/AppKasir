// import { Camera, User, UserCircle } from "lucide-react";
// // import { toast } from "react-toastify";
// // import { useEffect, useState } from "react";
// // import authService from "../../Services/authServices";

// export default function ProfileCard() {
// //   const [loading, setLoading] = useState(true);
  

// // const [profile, setProfile] = useState({
// //   username: "",
// //   nama: "",
// //   foto: "",
// // });
// // useEffect(() => {
// //   getProfile();
// // }, []);

// // const getProfile = async () => {
// //   try {
// //     setLoading(true);

// //     const data = await authService.getProfile();

// //     console.log("Profile :", data);

// //     if (data) {
// //       setProfile({
// //         username: data.username ?? "",
// //         nama: data.nama ?? "",
// //         foto: data.foto ?? "",
// //       });
// //     }
// //   } catch (err) {
// //     console.log(err);
// //     toast.error(err.message);
// //   } finally {
// //     setLoading(false);
// //   }
// // };
//   return (
//     <div className="min-h-screen bg-gray-100 p-4 md:p-6">
//       <div className="max-w-5xl mx-auto">
//         {/* Header */}
//         <div className="mb-6">
//           <h1 className="text-3xl font-bold text-gray-800">
//             Profil Admin
//           </h1>

//           <p className="text-gray-500 mt-1">
//             Kelola informasi akun administrator.
//           </p>
//         </div>

//         {/* Card */}
//         <div
//           className="
//           bg-white
//           rounded-3xl
//           shadow-lg
//           overflow-hidden
//           "
//         >
//           {/* Banner */}
//           <div
//             className="
//             h-36
//             bg-gradient-to-r
//             from-indigo-600
//             via-blue-600
//             to-cyan-500
//             "
//           />

//           <div className="px-6 pb-8">
//             {/* Foto */}
//             <div
//               className="
//               flex
//               justify-center
//               -mt-16
//               "
//             >
//               <div className="relative">
//                <div
//   className="
//   w-32
//   h-32
//   rounded-full
//   border-4
//   border-white
//   bg-gray-200
//   overflow-hidden
//   "
// >
//   {profile?.foto ? (
//     <img
//       src={profile.foto}
//       alt="Profile"
//       className="w-full h-full object-cover"
//     />
//   ) : (
//     <div className="flex items-center justify-center w-full h-full">
//       <UserCircle
//         size={110}
//         className="text-gray-400"
//       />
//     </div>
//   )}
// </div>
                 

//                 <button
//                   className="
//                   absolute
//                   bottom-1
//                   right-1

//                   w-10
//                   h-10

//                   rounded-full

//                   bg-indigo-600

//                   text-white

//                   flex
//                   items-center
//                   justify-center

//                   hover:bg-indigo-700

//                   duration-300
//                   "
//                 >
//                   <Camera size={18} />
//                 </button>
//               </div>
//             </div>

//             {/* Form */}
//             <div
//               className="
//               mt-10

//               grid

//               grid-cols-1
//               lg:grid-cols-2

//               gap-6
//               "
//             >
//               {/* Username */}

//               <div>
//                 <label
//                   className="
//                   font-semibold
//                   text-gray-700
//                   "
//                 >
//                   Username
//                 </label>

//                 <div className="relative mt-2">
//                   <User
//                     size={20}
//                     className="
//                     absolute
//                     left-4
//                     top-1/2
//                     -translate-y-1/2
//                     text-gray-400
//                     "
//                   />

//                   <input
//                   //  readOnly
//                   //   value={profile.username}
//                    readOnly
//     value={profile?.username ?? ""}
//                     type="text"
//                     placeholder="Username"
//                     className="
//                     w-full

//                     rounded-xl

//                     border

//                     border-gray-300

//                     pl-12
//                     pr-4

//                     py-3

//                     outline-none

//                     focus:ring-2
//                     focus:ring-indigo-500
//                     "
//                   />
//                 </div>
//               </div>

//               {/* Nama */}

//               <div>
//                 <label
//                   className="
//                   font-semibold
//                   text-gray-700
//                   "
//                 >
//                   Nama Lengkap
//                 </label>

//                 <div className="relative mt-2">
//                   <UserCircle
//                     size={20}
//                     className="
//                     absolute
//                     left-4
//                     top-1/2
//                     -translate-y-1/2
//                     text-gray-400
//                     "
//                   />

//                   <input
//                    readOnly
//     value={profile?.nama ?? ""}
//                   //  readOnly
//                   //   value={profile.nama}
//                     type="text"
//                     placeholder="Nama Lengkap"
//                     className="
//                     w-full

//                     rounded-xl

//                     border

//                     border-gray-300

//                     pl-12
//                     pr-4

//                     py-3

//                     outline-none

//                     focus:ring-2
//                     focus:ring-indigo-500
//                     "
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Button */}

//             <div
//               className="
//               mt-8

//               flex

//               justify-end
//               "
//             >
//               <button
//                 className="
//                 bg-indigo-600

//                 text-white

//                 px-8
//                 py-3

//                 rounded-xl

//                 font-semibold

//                 hover:bg-indigo-700

//                 duration-300
//                 "
//               >
//                 Simpan Perubahan
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// 
import { useEffect, useState } from "react";
import { User, UserCircle } from "lucide-react";
import { useAuth } from "../../Context/AuthContext";

export default function ProfileCard() {
  const {
    profile,
    loading,
    updateProfile,
  } = useAuth();

  const [form, setForm] = useState({
    username: "",
    nama: "",
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({
        username: profile.username ?? "",
        nama: profile.nama ?? "",
      });
    }
  }, [profile]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    setSaving(true);

    await updateProfile(form);

    setSaving(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-3 sm:p-4 md:p-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Profil Admin
          </h1>

          <p className="text-sm sm:text-base text-gray-500 mt-1">
            Kelola informasi akun administrator.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

          {/* Banner */}
          <div className="h-28 sm:h-36 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500" />

          <div className="p-5 sm:p-6 md:p-8">

            {/* Foto */}
            <div className="flex justify-center mb-8">
              <div
                className="
                w-28
                h-28
                sm:w-32
                sm:h-32
                rounded-full
                overflow-hidden
                border-4
                border-gray-200
                bg-gray-100
                shadow-md
                "
              >
                {profile?.foto ? (
                  <img
                    src={profile.foto}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <UserCircle
                      size={90}
                      className="text-gray-400"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Form */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Username */}
              <div>
                <label className="font-semibold text-gray-700">
                  Username
                </label>

                <div className="relative mt-2">
                  <User
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="Username"
                    className="
                    w-full
                    rounded-xl
                    border
                    border-gray-300
                    pl-12
                    pr-4
                    py-3
                    outline-none
                    focus:ring-2
                    focus:ring-indigo-500
                    "
                  />
                </div>
              </div>

              {/* Nama */}
              <div>
                <label className="font-semibold text-gray-700">
                  Nama Lengkap
                </label>

                <div className="relative mt-2">
                  <UserCircle
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="nama"
                    value={form.nama}
                    onChange={handleChange}
                    placeholder="Nama Lengkap"
                    className="
                    w-full
                    rounded-xl
                    border
                    border-gray-300
                    pl-12
                    pr-4
                    py-3
                    outline-none
                    focus:ring-2
                    focus:ring-indigo-500
                    "
                  />
                </div>
              </div>

            </div>

            {/* Button */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={handleSubmit}
                disabled={saving}
                className="
                w-full
                sm:w-auto
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                font-semibold
                rounded-xl
                px-8
                py-3
                duration-300
                disabled:opacity-60
                "
              >
                {saving
                  ? "Menyimpan..."
                  : "Simpan Perubahan"}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}