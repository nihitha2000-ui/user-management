// src/validation/userSchema.js
import * as Yup from "yup";

export const userSchema = Yup.object().shape({
  first_name: Yup.string().required("First name is required"),
  last_name: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  avatar: Yup.string().url("Must be a valid URL").required("Profile image link is required"),
});
