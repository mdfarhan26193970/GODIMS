import { useEffect, useState } from "react";
import {
  getAllUsers,
  getUserServices,
  createService,
  updateService,
  deleteService,
  deleteUser,
} from "../api/adminApi";

import UsersTable from "../Components/admin/UsersTable";
import UserServices from "../Components/admin/UserServices";
import UpdateServiceModal from "../Components/admin/UpdateServiceModal";
import CreateServiceModal from "../Components/admin/CreateServiceModal";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [services, setServices] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await getAllUsers();
    setUsers(data);
  };
  const handleDeleteService = async (id) => {
  const confirmDelete = window.confirm(
    "Delete this service?"
  );

  if (!confirmDelete) return;

  await deleteService(id);
  handleSelectUser(selectedUser);
};


  const handleDeleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    await deleteUser(id);
    loadUsers();
    setSelectedUser(null);
    setServices([]);
  };

  const handleSelectUser = async (user) => {
    setSelectedUser(user);
    const userServices = await getUserServices(user._id);
    setServices(userServices);
  };

  const handleCreateService = async (formData) => {
  try {
    await createService(formData);
    handleSelectUser(selectedUser);
  } catch (err) {
    console.error("Create failed", err);
  }
};

  const handleEditClick = (service) => {
  setSelectedService(service);
  setIsModalOpen(true);
};

const handleUpdateService = async (id, formData) => {
  await updateService(id, formData);

  setIsModalOpen(false);
  setSelectedService(null);

  handleSelectUser(selectedUser);
};
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 mt-10 md:mt-16">

      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      <UsersTable
        users={users}
        onSelect={handleSelectUser}
        onDelete={handleDeleteUser}
      />

      {selectedUser && (
        <>
          <div className="flex justify-between items-center mt-6">
            <h2 className="text-2xl">
              Services of {selectedUser.name}
            </h2>

            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-green-600 px-4 py-2 rounded-xl"
            >
              Create Service
            </button>
          </div>

          <UserServices
            services={services}
            onEdit={handleEditClick}
            onDelete={handleDeleteService}
            />
        </>
      )}
        <UpdateServiceModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            service={selectedService}
            onUpdate={handleUpdateService}
            />
        <CreateServiceModal
            isOpen={isCreateModalOpen}
            onClose={() => setIsCreateModalOpen(false)}
            selectedUser={selectedUser}
            onCreate={handleCreateService}
        />
    </div>
  );
}