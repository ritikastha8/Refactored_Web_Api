import { z } from "zod";
import { UserSchema } from "../types/user.type";

// For creating user
export const CreateUserDTO = UserSchema.pick({ id: true, username: true, email: true, name: true, age: true });
export type CreateUserDTO = z.infer<typeof CreateUserDTO>;

// For updating user
export const UpdateUserDTO = UserSchema.pick({ username: true, email: true, name: true, age: true });
export type UpdateUserDTO = z.infer<typeof UpdateUserDTO>;
