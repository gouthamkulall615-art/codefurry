/**
 * Auth Controller Example: Sync Firebase authenticated user with Database (MongoDB / PostgreSQL / SQL)
 */

export async function syncGoogleUser(req, res) {
  try {
    // req.user has already been cryptographically verified by verifyFirebaseToken middleware
    const { uid, email, name, picture } = req.user;

    // Pseudo-code database query example (e.g. Mongoose or Prisma):
    /*
    let user = await User.findOne({ firebaseUid: uid });
    if (!user) {
      // Check by email to prevent duplicate accounts if user signed up earlier via another method
      user = await User.findOne({ email });
      if (user) {
        user.firebaseUid = uid;
        if (!user.avatar) user.avatar = picture;
        await user.save();
      } else {
        user = await User.create({
          firebaseUid: uid,
          email,
          name,
          avatar: picture,
          createdAt: new Date(),
        });
      }
    }
    */

    return res.status(200).json({
      success: true,
      message: "User authenticated and synchronized successfully.",
      user: {
        firebaseUid: uid,
        email,
        name,
        photoURL: picture,
      },
    });
  } catch (error) {
    console.error("[AuthController] User sync error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error syncing authenticated user.",
    });
  }
}
