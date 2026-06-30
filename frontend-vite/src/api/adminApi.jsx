import axiosInstance from "../axios";

const API = "/api/admin";

// GET all users
export const getAllUsers = async () => {
  const res = await axiosInstance.get(`${API}/users`);
  return res.data;
};

// GET user services
export const getUserServices = async (userId) => {
  const res = await axiosInstance.get(`${API}/services/${userId}`);
  return res.data;
};

// CREATE service
export const createService = async (serviceData) => {
  console.log(import.meta.env.VITE_API_URL);
  const res = await axiosInstance.post(`${API}/services`, serviceData);
  return res.data;
};

// UPDATE service
export const updateService = async (id, updatedData) => {
  const res = await axiosInstance.put(`${API}/services/${id}`, updatedData);
  return res.data;
};

// DELETE user
export const deleteUser = async (id) => {
  const res = await axiosInstance.delete(`${API}/users/${id}`);
  return res.data;
};

// DELETE service
export const deleteService = async (id) => {
  const res = await axiosInstance.delete(`${API}/services/${id}`);
  return res.data;
};

// PHP one
// import axiosInstance from "../axios";

// const API = "/api/admin";

// const toFormData = (data) => {
//   const params = new URLSearchParams();

//   Object.entries(data).forEach(([key, value]) => {
//     if (value !== undefined && value !== null) {
//       params.append(key, value);
//     }
//   });

//   return params;
// };

// export const getAllUsers = async () => {
//   try {
//     const res = await axiosInstance.get(`${API}/users.php`);
//     return res.data.data || [];
//   } catch (error) {
//     console.error("getAllUsers error:", error.response?.data || error.message);
//     throw error;
//   }
// };

// export const getUserServices = async (userId) => {
//   try {
//     const res = await axiosInstance.get(`${API}/services.php`, {
//       params: { userId },
//     });
//     return res.data.data || [];
//   } catch (error) {
//     console.error("getUserServices error:", error.response?.data || error.message);
//     throw error;
//   }
// };

// export const createService = async (data) => {
//   try {
//     const res = await axiosInstance.post(
//       `${API}/create_service.php`,
//       toFormData(data),
//       {
//         headers: {
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//       }
//     );
//     return res.data;
//   } catch (error) {
//     console.error("createService error:", error.response?.data || error.message);
//     throw error;
//   }
// };

// export const updateService = async (id, data) => {
//   try {
//     const res = await axiosInstance.post(
//       `${API}/update_service.php`,
//       toFormData({ id, ...data }),
//       {
//         headers: {
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//       }
//     );
//     return res.data;
//   } catch (error) {
//     console.error("updateService error:", error.response?.data || error.message);
//     throw error;
//   }
// };

// export const deleteUser = async (id) => {
//   try {
//     const res = await axiosInstance.post(
//       `${API}/delete_user.php`,
//       toFormData({ id }),
//       {
//         headers: {
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//       }
//     );
//     return res.data;
//   } catch (error) {
//     console.error("deleteUser error:", error.response?.data || error.message);
//     throw error;
//   }
// };

// export const deleteService = async (id) => {
//   try {
//     const res = await axiosInstance.post(
//       `${API}/delete_service.php`,
//       toFormData({ id }),
//       {
//         headers: {
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//       }
//     );
//     return res.data;
//   } catch (error) {
//     console.error("deleteService error:", error.response?.data || error.message);
//     throw error;
//   }
// };