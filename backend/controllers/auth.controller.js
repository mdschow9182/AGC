import { supabase } from "../config/supabase.js";

const mapSupabaseAuthError = (error) => {
  const message = error?.message || "";
  const normalized = message.toLowerCase();

  if (!message) {
    return { status: 401, error: "Authentication failed." };
  }

  if (
    normalized.includes("user not found") ||
    normalized.includes("invalid login credentials")
  ) {
    return {
      status: 401,
      error: "Invalid email or password.",
    };
  }

  if (
    normalized.includes("invalid password") ||
    normalized.includes("wrong password")
  ) {
    return {
      status: 401,
      error: "The password you entered is incorrect.",
    };
  }

  if (
    normalized.includes("email not confirmed") ||
    normalized.includes("not confirmed")
  ) {
    return {
      status: 403,
      error: "Please confirm your email before signing in.",
    };
  }

  if (
    normalized.includes("rate limit") ||
    normalized.includes("too many requests")
  ) {
    return {
      status: 429,
      error: "Too many attempts. Please wait and try again.",
    };
  }

  if (
    normalized.includes("already registered") ||
    normalized.includes("already exists")
  ) {
    return {
      status: 409,
      error: "An account with this email already exists.",
    };
  }

  return {
    status: 401,
    error: message,
  };
};

export const authController = {
  // ===========================
  // LOGIN
  // ===========================
  login: async (req, res, next) => {
    try {
      const email = req.body?.email?.toString().trim().toLowerCase();
      const password = req.body?.password?.toString();

      if (!email || !password) {
        return res.status(400).json({
          error: "Email and password are required.",
        });
      }

      if (!supabase) {
        return res.status(503).json({
          error: "Supabase is not configured.",
        });
      }

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (error) {
        const mapped = mapSupabaseAuthError(error);
        return res.status(mapped.status).json({
          error: mapped.error,
        });
      }

      const role =
        (data?.user?.user_metadata?.role || req.body?.role || "viewer")
          .toString()
          .trim()
          .toLowerCase();

      const safeUser = {
        id: data?.user?.id || null,
        email: data?.user?.email || email,
        role,
      };

      return res.json({
        message: "Signed in successfully",
        accessToken: data.session?.access_token,
        user: safeUser,
      });
    } catch (error) {
      next(error);
    }
  },

  // ===========================
  // REGISTER
  // ===========================
  register: async (req, res, next) => {
    try {
      const email = req.body?.email?.toString().trim().toLowerCase();
      const password = req.body?.password?.toString();
      const role = req.body?.role || "viewer";

      if (!email || !password) {
        return res.status(400).json({
          error: "Email and password are required.",
        });
      }

      if (!supabase) {
        return res.status(503).json({
          error: "Supabase is not configured.",
        });
      }

      const { data, error } =
        await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              role,
            },
          },
        });

      if (error) {
        const mapped = mapSupabaseAuthError(error);

        return res.status(mapped.status).json({
          error: mapped.error,
        });
      }

      return res.status(201).json({
        message: "User registered successfully.",
        user: data.user,
        session: data.session,
      });
    } catch (error) {
      next(error);
    }
  },

  // ===========================
  // CURRENT USER
  // ===========================
  me: async (req, res) => {
    return res.json({
      user: req.user,
    });
  },

  // ===========================
  // LOGOUT
  // ===========================
  logout: async (req, res) => {
    try {
      if (!supabase) {
        return res.status(503).json({
          error: "Supabase is not configured.",
        });
      }

      await supabase.auth.signOut();

      return res.json({
        message: "Signed out successfully.",
      });
    } catch (error) {
      return res.status(500).json({
        error: error.message,
      });
    }
  },
};