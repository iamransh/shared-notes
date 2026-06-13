import { API_INSTANCE, AUTH_API_INSTANCE } from ".";
import { SignupType } from "../types/createUser";

export const createUser = async (data: SignupType) => {
  const res = await AUTH_API_INSTANCE.post("/signup", data);
  return res;
};
