import API_INSTANCE from ".";
import { SignupType } from "../types/createUser";

export const createUser = async (data: SignupType) => {
  const res = await API_INSTANCE.post("/signup", data);
  return res;
};
