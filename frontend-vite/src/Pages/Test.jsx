import React, { useEffect, useState } from "react";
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

export default function Test() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [services, setServices] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoadingUsers(true);
      setError("");
      const data = await getAllUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load users:", err);
      setError("Failed to load users");
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleSelectUser = async (user) => {
    if (!user?._id) return;

    try {
      setSelectedUser(user);
      setLoadingServices(true);
      setError("");

      const userServices = await getUserServices(user._id);
      setServices(Array.isArray(userServices) ? userServices : []);
    } catch (err) {
      console.error("Failed to load user services:", err);
      setError("Failed to load user services");
      setServices([]);
    } finally {
      setLoadingServices(false);
    }
  };

  const handleDeleteService = async (id) => {
    const confirmDelete = window.confirm("Delete this service?");
    if (!confirmDelete) return;

    try {
      await deleteService(id);

      if (selectedUser) {
        await handleSelectUser(selectedUser);
      }
    } catch (err) {
      console.error("Delete service failed:", err);
      setError("Failed to delete service");
    }
  };

  const handleDeleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (!confirmDelete) return;

    try {
      await deleteUser(id);
      await loadUsers();
      setSelectedUser(null);
      setServices([]);
    } catch (err) {
      console.error("Delete user failed:", err);
      setError("Failed to delete user");
    }
  };

  const handleCreateService = async (formData) => {
    try {
      setError("");

      if (!selectedUser?._id) {
        setError("No user selected");
        return;
      }

      // ensure selected user id is included if modal/form doesn't send it
      const payload = {
        ...formData,
        user: formData.user || selectedUser._id,
      };

      await createService(payload);

      setIsCreateModalOpen(false);

      await handleSelectUser(selectedUser);
    } catch (err) {
      console.error("Create failed:", err);
      setError("Failed to create service");
    }
  };

  const handleEditClick = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleUpdateService = async (id, formData) => {
    try {
      setError("");

      await updateService(id, formData);

      setIsModalOpen(false);
      setSelectedService(null);

      if (selectedUser) {
        await handleSelectUser(selectedUser);
      }
    } catch (err) {
      console.error("Update failed:", err);
      setError("Failed to update service");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 md:p-8 mt-10 md:mt-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-bold">Admin Dashboard Test</h1>

          <button
            onClick={loadUsers}
            className="rounded-xl bg-blue-600 px-4 py-2 font-medium hover:bg-blue-700 transition"
          >
            Refresh Users
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">
            {error}
          </div>
        )}

        <div className="rounded-2xl border border-white/10 bg-slate-800/60 p-4 md:p-6">
          {loadingUsers ? (
            <p className="text-slate-300">Loading users...</p>
          ) : (
            <UsersTable
              users={users}
              onSelect={handleSelectUser}
              onDelete={handleDeleteUser}
            />
          )}
        </div>

        {selectedUser && (
          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-800/60 p-4 md:p-6">
            <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">
                  Services of {selectedUser.name}
                </h2>
                <p className="text-sm text-slate-400">{selectedUser.email}</p>
              </div>

              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="rounded-xl bg-green-600 px-4 py-2 font-medium hover:bg-green-700 transition"
              >
                Create Service
              </button>
            </div>

            {loadingServices ? (
              <p className="text-slate-300">Loading services...</p>
            ) : (
              <UserServices
                services={services}
                onEdit={handleEditClick}
                onDelete={handleDeleteService}
              />
            )}
          </div>
        )}

        <UpdateServiceModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedService(null);
          }}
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
    </div>
  );
}