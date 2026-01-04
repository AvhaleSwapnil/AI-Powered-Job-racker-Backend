import type { Request, Response } from "express";
import crypto from "crypto";
import { renderFile } from "ejs";
import path from "path";
import User from "../../models/user.model.ts";
import { sendEmail } from "../../utils/sendEmail.ts";

export async function resendVerificationEmail(req: Request, res: Response) {
  try {
    const { token } = req.query;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Invalid or missing token",
      });
    }

    const user = await User.findOne({
      emailVerificationToken: token,
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired token",
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email already verified",
      });
    }

    const newToken = crypto.randomBytes(32).toString("hex");
    const expires = Date.now() + 15 * 60 * 1000;

    user.emailVerificationToken = newToken;
    user.emailVerificationExpires = new Date(expires);

    await user.save();

    const verificationUrl = `${process.env.BASE_URL}/auth/verify-email?token=${newToken}`;

    const resendUrl = `${process.env.BASE_URL}/auth/resend-verification-email?token=${newToken}`;

    const html = await renderFile(path.join(process.cwd(), "src/templates/emailVerification.ejs"), {
      name: user.fullName,
      verificationUrl,
      resendUrl,
    });

    await sendEmail({
      to: user.email,
      subject: "Verify your email",
      text: `Please verify your email by clicking on the following link: ${verificationUrl}`,
      html: html,
    });

    return res.status(200).json({
      success: true,
      message: "Verification email resent successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
