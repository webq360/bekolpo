import z from "zod";

const registerUser = z.object({
  name: z
    .string()
    .min(1, "Name is required to create a user!")
    .max(40, "Name must be less than 40 characters!"),
  email: z
    .string()
    .email("Invalid email format!")
    .min(1, "Email is required to create a user!")
    .max(50, "Email must be less than 50 characters!"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long!")
    .max(20, "Password must be less than 20 characters!"),
  role: z.string().optional(),
  contactNo: z.string().optional(),
});

const loginUser = z.object({
  email: z
    .string()
    .min(1, "Email or phone number is required!"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long!")
    .max(50, "Password must be less than 50 characters!"),
});

const loginUserUsingProvider = z.object({
  name: z
    .string()
    .min(1, "Name is required to create a user!")
    .max(40, "Name must be less than 40 characters!"),
  email: z
    .string()
    .email("Invalid email format!")
    .min(1, "Email is required to create a user!")
    .max(50, "Email must be less than 50 characters!"),
});

export const AuthValidations = {
  registerUser,
  loginUser,
  loginUserUsingProvider,
};
