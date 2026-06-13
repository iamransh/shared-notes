import { API_INSTANCE } from ".";
import { SignupType } from "../types/createUser";

export const createNote = async () => {
  const res = await API_INSTANCE.post("/notes");
  return res;
};
export const getNote = async (id: string) => {
  const res = await API_INSTANCE.get(`/notes/${id}`);
  return res;
};
export const updateNote = async (id: string) => {
  const res = await API_INSTANCE.put(`/notes/${id}`);
  return res;
};
export const deleteNote = async (id: string) => {
  const res = await API_INSTANCE.delete(`/notes/${id}`);
  return res;
};
export const getAllNotes = async () => {
  const res = await API_INSTANCE.get("/notes/all");
  return res;
};
