import { supabase } from "../lib/supabase";

const authService = {
  login(email, password) {
    return supabase.auth.signInWithPassword({
      email,
      password,
    });
  },

  logout() {
    return supabase.auth.signOut();
  },

  getSession() {
    return supabase.auth.getSession();
  },

  getUser() {
    return supabase.auth.getUser();
  },

  onAuthStateChange(callback) {
    return supabase.auth.onAuthStateChange(callback);
  },

  async getProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    const { data, error } = await supabase
      .from("admin_profile")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error) throw error;

    return data;
  },

  async updateProfile(data) {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error("User tidak ditemukan");

    const { data: result, error } = await supabase
      .from("admin_profile")
      .update({
        username: data.username,
        nama: data.nama,
      })
      .eq("id", user.id)
      .select()
      .single();

    if (error) throw error;

    return result;
  },

  // =========================
  // UBAH PASSWORD
  // =========================
  async updatePassword(password) {
    const { data, error } = await supabase.auth.updateUser({
      password: password,
    });

    if (error) {
      throw error;
    }

    return data;
  },
};

export default authService;
