import mongoose from "mongoose";
import {
  actorSchemaSnippet,
  baseSchemaSnippet,
  schemaOptions,
} from "../../../utils/mongoose.utils";
import { InternalUser, userRole } from "../../../types/user";

const userSchema = new mongoose.Schema<InternalUser>(
  {
    ...baseSchemaSnippet,
    name: { type: String, required: [true, "Provide a name"] },
    email: {
      type: String,
      required: [true, "Provide an email"],
      lowercase: true,
      trim: true,
      unique: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Provide a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Provide a password"],
      select: false,
    },
    roles: {
      type: [String],
      enum: Object.values(userRole),
      default: [userRole.User],
    },
    imageUrl: { type: String },

    // -----
    loginToken: { type: String },
    loginTokenExpiresAt: { type: Number },
    resetPasswordToken: { type: String },
    resetPasswordTokenExpiresAt: { type: Number },
    activationToken: { type: String },
    activationTokenExpiresAt: { type: Number },
    // -----
    ...actorSchemaSnippet,
  },
  schemaOptions,
);

userSchema.index({ name: "text", email: "text" });
userSchema.index({ roles: 1, updatedAt: -1 });
userSchema.index({ updatedAt: -1 });

// //Encrypt password using bcrypt
// userSchema.pre("save", async function (next) {
//   this.fullname = `${this.firstname} ${this.lastname}`;
//   if (!this.isModified("password")) {
//     next();
//   }
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
// });

// //match user entered password to hashed password in db
// userSchema.methods.matchPassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };
// //Sign JWT and return
// userSchema.methods.getSignedJwtToken = function () {
//   return jwt.sign(
//     {
//       id: this._id,
//       role: this.role,
//       firstname: this.firstname,
//       lastname: this.lastname,
//       email: this.email,
//       phone: this.phone,
//       // tenant: this.tenant,
//     },
//     process.env.JWT_SECRET,
//     {
//       expiresIn: process.env.JWT_EXPIRE,
//     }
//   );
// };
// //Generate and hash password token
// userSchema.methods.getResetPasswordToken = function () {
//   //Generate token
//   const resetToken = crypto.randomBytes(20).toString("hex");
//   //Hash token and set to resetPasswordToken field
//   this.resetPasswordToken = crypto
//     .createHash("sha256")
//     .update(resetToken)
//     .digest("hex");

//   //set expire
//   this.resetPasswordExpire = Date.now() + 10 * 60 * 1000;
//   return resetToken;
// };

// //Generate and hash password token
// userSchema.methods.getActivationToken = function () {
//   //Generate token
//   const activationToken = crypto.randomBytes(20).toString("hex");
//   //Hash token and set to activationToken field
//   this.activationToken = crypto
//     .createHash("sha256")
//     .update(activationToken)
//     .digest("hex");

//   //set expire
//   this.activationExpire = Date.now() + 300 * 60 * 1000;
//   return activationToken;
// };

// userSchema.index({
//   // tenant: "text",
//   email: "text",
//   isTrial: "text",
//   firstname: "text",
//   lastname: "text",
// });

// // * Disable Subscription validation
// // userSchema.path("subscription").validate(async (value) => {
// //   return await mongoose.model("Subscription").findById(value);
// // }, "Subscription does not exist");

export const MUser = mongoose.model<InternalUser>("User", userSchema);
