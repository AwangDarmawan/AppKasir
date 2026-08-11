// import { Menu, Bell, UserCircle, ChevronDown } from "lucide-react";

// export default function Navbar({ setOpenSidebar }) {
  
//   return (
//     <nav
//       className="
//       sticky
//       top-0
//       z-40

//       h-16

//       bg-white

//       border-b

//       border-gray-200

//       px-4
//       md:px-6

//       flex
//       items-center
//       justify-between

//       shadow-sm
//       "
//     >
//       {/* Left */}

//       <div className="flex items-center gap-3">
//         {/* Mobile Menu */}

//         <button
//           onClick={() => setOpenSidebar(true)}
//           className="
//           lg:hidden

//           p-2

//           rounded-lg

//           hover:bg-gray-100

//           duration-300
//           "
//         >
//           <Menu size={24} />
//         </button>

//         <div>
//           <h1
//             className="
//             font-bold

//             text-gray-800

//             text-lg

//             xs:text-base
//             "
//           >
//             Kasir App
//           </h1>

//           <p
//             className="
//             text-xs

//             text-gray-500

//             hidden
//             sm:block
//             "
//           >
//             Inventory Management
//           </p>
//         </div>
//       </div>

//       {/* Right */}

//       <div className="flex items-center gap-3">
//         {/* Notification */}

//         <button
//           className="
//           relative

//           p-2

//           rounded-lg

//           hover:bg-gray-100

//           duration-300
//           "
//         >
//           <Bell size={21} />

//           <span
//             className="
//             absolute

//             top-2

//             right-2

//             w-2

//             h-2

//             rounded-full

//             bg-red-500
//             "
//           />
//         </button>

//         {/* Profile */}

//         <button
//           className="
//           flex
//           items-center
//           gap-3

//           rounded-xl

//           px-2
//           py-2

//           hover:bg-gray-100

//           duration-300
//           "
//         >
//           <UserCircle
//             size={38}
//             className="text-indigo-600"
//           />

//           <div className="hidden sm:block text-left">
//             <h2
//               className="
//               font-semibold

//               text-gray-800

//               text-sm
//               "
//             >
//               Admin
//             </h2>

//             <p
//               className="
//               text-xs

//               text-gray-500
//               "
//             >
//               Administrator
//             </p>
//           </div>

//           <ChevronDown
//             size={18}
//             className="hidden sm:block text-gray-500"
//           />
//         </button>
//       </div>
//     </nav>
//   );
// }




import { useEffect, useRef, useState } from "react";
import {
  Menu,
  Bell,
  UserCircle,
  ChevronDown,
  LogOut,
  User,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";

export default function Navbar({ setOpenSidebar }) {
  const navigate = useNavigate();

  const { profile, logout } = useAuth();

  const [openMenu, setOpenMenu] = useState(false);

  const menuRef = useRef(null);

  useEffect(() => {
    const closeMenu = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setOpenMenu(false);
      }
    };

    document.addEventListener("mousedown", closeMenu);

    return () => {
      document.removeEventListener(
        "mousedown",
        closeMenu
      );
    };
  }, []);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <nav
      className="
      sticky
      top-0
      z-40
      h-16
      bg-white
      border-b
      border-gray-200
      px-4
      md:px-6
      flex
      items-center
      justify-between
      shadow-sm
      "
    >
      {/* Left */}

      <div className="flex items-center gap-3">
        <button
          onClick={() => setOpenSidebar(true)}
          className="
          lg:hidden
          p-2
          rounded-lg
          hover:bg-gray-100
          duration-300
          "
        >
          <Menu size={24} />
        </button>

        <div>
          <h1 className="font-bold text-lg">
            Kasir App
          </h1>

          <p className="text-xs text-gray-500 hidden sm:block">
            Inventory Management
          </p>
        </div>
      </div>

      {/* Right */}

      <div className="flex items-center gap-3">

        {/* Notification */}

        <button
          className="
          relative
          p-2
          rounded-lg
          hover:bg-gray-100
          duration-300
          "
        >
          <Bell size={20} />

          <span
            className="
            absolute
            top-2
            right-2
            w-2
            h-2
            rounded-full
            bg-red-500
            "
          />
        </button>

        {/* Profile */}

        <div
          className="relative"
          ref={menuRef}
        >
          <button
            onClick={() =>
              setOpenMenu(!openMenu)
            }
            className="
            flex
            items-center
            gap-3
            rounded-xl
            px-2
            py-2
            hover:bg-gray-100
            duration-300
            "
          >
            {profile?.foto ? (
              <img
                src={profile.foto}
                alt={profile.nama}
                className="
                w-10
                h-10
                rounded-full
                object-cover
                "
              />
            ) : (
              <UserCircle
                size={40}
                className="text-indigo-600"
              />
            )}

            <div className="hidden sm:block text-left">
              <h2 className="font-semibold">
                {profile?.nama || "Admin"}
              </h2>

              <p className="text-xs text-gray-500">
                @{profile?.username || "-"}
              </p>
            </div>

            <ChevronDown
              size={18}
              className={`
                duration-300
                ${
                  openMenu
                    ? "rotate-180"
                    : ""
                }
              `}
            />
          </button>

          {openMenu && (
            <div
              className="
              absolute
              right-0
              mt-3
              w-56
              bg-white
              rounded-xl
              shadow-xl
              border
              overflow-hidden
              "
            >
              <div className="px-4 py-3 border-b">
                <p className="font-semibold">
                  {profile?.nama}
                </p>

                <p className="text-sm text-gray-500">
                  @{profile?.username}
                </p>
              </div>

              <button
                onClick={() => {
                  navigate("/profile");
                  setOpenMenu(false);
                }}
                className="
                w-full
                flex
                items-center
                gap-3
                px-4
                py-3
                hover:bg-gray-100
                duration-300
                "
              >
                <User size={18} />
                Profile
              </button>

              <button
                onClick={handleLogout}
                className="
                w-full
                flex
                items-center
                gap-3
                px-4
                py-3
                text-red-600
                hover:bg-red-50
                duration-300
                "
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}