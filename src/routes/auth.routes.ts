import { Router } from "express";
import { SignUp } from "../controllers/auth/signup.controller.ts";
import { validate } from "../middleware/validate.ts";
import { signupValidator } from "../validators/auth.validators.ts";
import { verifyEmail } from "../controllers/auth/verifyemail.controller.ts";
import { resendVerificationEmail } from "../controllers/auth/resendverificationemail.controller.ts";

const authRouter = Router();

authRouter.post("/sign-up", signupValidator, validate, SignUp);
authRouter.get("/verify-email", verifyEmail);
authRouter.get("/resend-verification-email", resendVerificationEmail);

export default authRouter;
