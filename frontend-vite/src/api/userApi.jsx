import axiosInstance from "../axios"; // adjust path

const API = "/api/user";

export const getProfile = async () => {
  const res = await axiosInstance.get(`${API}/profile`);
  return res.data;
};

export const updateProfile = async (data) => {
  const res = await axiosInstance.put(`${API}/profile`, data);
  return res.data;
};

export const getMyServices = async () => {
  const res = await axiosInstance.get(`${API}/services`);
  return res.data;
};