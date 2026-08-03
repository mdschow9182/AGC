import User from "../models/user.model.js";

export const userController = {
  // ===========================
  // GET USER PROFILE
  // ===========================
  getProfile: async (req, res, next) => {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          error: "User ID not found in request.",
        });
      }

      // Find user by Supabase ID
      const user = await User.findOne({ email: req.user?.email });

      if (!user) {
        // Create user if doesn't exist (first login)
        const newUser = new User({
          name: req.user?.user_metadata?.name || req.user?.email?.split("@")[0] || "User",
          email: req.user?.email,
          role: req.user?.user_metadata?.role || "viewer",
          lastLogin: new Date(),
        });

        await newUser.save();

        return res.json({
          user: {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone,
            organization: newUser.organization,
            role: newUser.role,
            profileImage: newUser.profileImage,
            status: newUser.status,
            lastLogin: newUser.lastLogin,
            createdAt: newUser.createdAt,
          },
        });
      }

      // Update last login
      user.lastLogin = new Date();
      await user.save();

      return res.json({
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          organization: user.organization,
          role: user.role,
          profileImage: user.profileImage,
          status: user.status,
          lastLogin: user.lastLogin,
          createdAt: user.createdAt,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  // ===========================
  // UPDATE USER PROFILE
  // ===========================
  updateProfile: async (req, res, next) => {
    try {
      const userId = req.user?.id;
      const { name, phone, organization, profileImage } = req.body;

      if (!userId) {
        return res.status(401).json({
          error: "User ID not found in request.",
        });
      }

      const user = await User.findOne({ email: req.user?.email });

      if (!user) {
        return res.status(404).json({
          error: "User not found.",
        });
      }

      // Update allowed fields
      if (name !== undefined) user.name = name;
      if (phone !== undefined) user.phone = phone;
      if (organization !== undefined) user.organization = organization;
      if (profileImage !== undefined) user.profileImage = profileImage;

      await user.save();

      return res.json({
        message: "Profile updated successfully.",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          organization: user.organization,
          role: user.role,
          profileImage: user.profileImage,
          status: user.status,
          lastLogin: user.lastLogin,
          createdAt: user.createdAt,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  // ===========================
  // GET ALL USERS (ADMIN ONLY)
  // ===========================
  getAllUsers: async (req, res, next) => {
    try {
      const users = await User.find({})
        .select("-password")
        .sort({ createdAt: -1 });

      return res.json({
        users,
        count: users.length,
      });
    } catch (error) {
      next(error);
    }
  },

  // ===========================
  // UPDATE USER STATUS (ADMIN ONLY)
  // ===========================
  updateUserStatus: async (req, res, next) => {
    try {
      const { userId } = req.params;
      const { status } = req.body;

      if (!["active", "inactive", "suspended"].includes(status)) {
        return res.status(400).json({
          error: "Invalid status value.",
        });
      }

      const user = await User.findByIdAndUpdate(
        userId,
        { status },
        { new: true }
      ).select("-password");

      if (!user) {
        return res.status(404).json({
          error: "User not found.",
        });
      }

      return res.json({
        message: "User status updated successfully.",
        user,
      });
    } catch (error) {
      next(error);
    }
  },
};
