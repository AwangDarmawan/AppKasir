import { useState } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaLock,
} from "react-icons/fa";
import { toast } from "react-toastify";
import authService from "../Services/authServices";
import SideNav from "../Components/Bar/SideNav";


export default function PasswordPages() {
  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validasi password
    if (!form.password.trim()) {
      toast.warning("Password baru wajib diisi.");
      return;
    }

    if (!form.confirmPassword.trim()) {
      toast.warning(
        "Konfirmasi password wajib diisi."
      );
      return;
    }

    // Minimal password
    if (form.password.length < 6) {
      toast.warning(
        "Password minimal 6 karakter."
      );
      return;
    }

    // Password harus sama
    if (
      form.password !==
      form.confirmPassword
    ) {
      toast.error(
        "Konfirmasi password tidak sama."
      );
      return;
    }

    try {
      setLoading(true);

      await authService.updatePassword(
        form.password
      );

      toast.success(
        "Password berhasil diubah."
      );

      // Reset form
      setForm({
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error(
        "Gagal mengubah password:",
        error
      );

      toast.error(
        error.message ||
          "Gagal mengubah password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <SideNav>
    <div className="w-full">

      {/* ========================= */}
      {/* HEADER */}
      {/* ========================= */}

      <div className="mb-6">
        <h1
          className="
            text-2xl
            font-bold
            text-gray-800
            xs:text-xl
            xe:text-xl
          "
        >
          Ubah Password
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Ubah password akun Anda untuk
          menjaga keamanan akun.
        </p>
      </div>

      {/* ========================= */}
      {/* CARD */}
      {/* ========================= */}

      <div
        className="
          w-full
          max-w-2xl
          bg-white
          rounded-2xl
          border
          border-gray-200
          shadow-sm
          p-6
          xs:p-4
          xe:p-5
          sm:p-6
        "
      >

        {/* ICON + TITLE */}

        <div
          className="
            flex
            items-center
            gap-4
            mb-6
          "
        >
          <div
            className="
              w-12
              h-12
              rounded-xl
              bg-indigo-100
              flex
              items-center
              justify-center
              shrink-0
            "
          >
            <FaLock
              className="
                text-indigo-600
                text-xl
              "
            />
          </div>

          <div>
            <h2
              className="
                text-lg
                font-bold
                text-gray-800
              "
            >
              Keamanan Akun
            </h2>

            <p
              className="
                text-sm
                text-gray-500
              "
            >
              Buat password baru untuk akun
              Anda.
            </p>
          </div>
        </div>

        {/* ========================= */}
        {/* FORM */}
        {/* ========================= */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* ========================= */}
          {/* PASSWORD BARU */}
          {/* ========================= */}

          <div>
            <label
              className="
                block
                mb-2
                text-sm
                font-semibold
                text-gray-700
              "
            >
              Password Baru
            </label>

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Masukkan password baru"
                autoComplete="new-password"
                className="
                  w-full
                  rounded-xl
                  border
                  border-gray-300
                  bg-white
                  px-4
                  py-3
                  pr-12
                  text-gray-800
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-2
                  focus:ring-indigo-100
                "
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    (prev) => !prev
                  )
                }
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                  hover:text-gray-600
                "
              >
                {showPassword ? (
                  <FaEyeSlash size={18} />
                ) : (
                  <FaEye size={18} />
                )}
              </button>

            </div>

            <p
              className="
                mt-2
                text-xs
                text-gray-500
              "
            >
              Password minimal 6 karakter.
            </p>
          </div>

          {/* ========================= */}
          {/* KONFIRMASI PASSWORD */}
          {/* ========================= */}

          <div>
            <label
              className="
                block
                mb-2
                text-sm
                font-semibold
                text-gray-700
              "
            >
              Konfirmasi Password
            </label>

            <div className="relative">

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                value={
                  form.confirmPassword
                }
                onChange={handleChange}
                placeholder="Masukkan ulang password"
                autoComplete="new-password"
                className="
                  w-full
                  rounded-xl
                  border
                  border-gray-300
                  bg-white
                  px-4
                  py-3
                  pr-12
                  text-gray-800
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-2
                  focus:ring-indigo-100
                "
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    (prev) => !prev
                  )
                }
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                  hover:text-gray-600
                "
              >
                {showConfirmPassword ? (
                  <FaEyeSlash size={18} />
                ) : (
                  <FaEye size={18} />
                )}
              </button>

            </div>
          </div>

          {/* ========================= */}
          {/* BUTTON */}
          {/* ========================= */}

          <div className="pt-2">

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                rounded-xl
                bg-indigo-600
                hover:bg-indigo-700
                py-3
                text-white
                font-semibold
                transition
                duration-300
                disabled:opacity-60
                disabled:cursor-not-allowed
              "
            >
              {loading
                ? "Menyimpan..."
                : "Ubah Password"}
            </button>

          </div>

        </form>
      </div>
    </div>
    </SideNav>
    </>
  );
}