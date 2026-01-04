import type { Request, Response } from "express";
import User from "../../models/user.model.ts";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { sendEmail } from "../../utils/sendEmail.ts";
import { renderFile } from "ejs";
import path from "path";

export async function SignUp(req: Request, res: Response) {
  try {
    const { fullName, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const verificationToken = crypto.randomBytes(32).toString("hex");
    const verificationExpires = Date.now() + 15 * 60 * 1000; // 15 minutes

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      isEmailVerified: false,
      emailVerificationToken: verificationToken,
      emailVerificationExpires: verificationExpires,
      provider: "local",
    });

    const verificationUrl = `${process.env.BASE_URL}/auth/verify-email?token=${verificationToken}`;
    const resendUrl = `${process.env.BASE_URL}/auth/resend-verification-email?token=${verificationToken}`;

    const html = await renderFile(path.join(process.cwd(), "src/templates/emailVerification.ejs"), {
      name: fullName,
      verificationUrl,
      resendUrl,
    });

    await sendEmail({
      to: email,
      subject: "Verify your email",
      text: `Please verify your email by clicking on the following link: ${verificationUrl}`,
      html: html,
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully. Please verify your email.",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
