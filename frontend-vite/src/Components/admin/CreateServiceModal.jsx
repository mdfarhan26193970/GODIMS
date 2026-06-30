import { useEffect, useState } from "react";

export default function CreateServiceModal({
  isOpen,
  onClose,
  selectedUser,
  onCreate,
}) {
  const [form, setForm] = useState({
    projectType: "",
    projectDetails: "",
    domainStartDate: "",
    domainExpiryDate: "",
    hostingExpiryDate: "",
    maintenanceExpiryDate: "",
  });

  useEffect(() => {
    if (isOpen) {
      setForm({
        projectType: "",
        projectDetails: "",
        domainStartDate: "",
        domainExpiryDate: "",
        hostingExpiryDate: "",
        maintenanceExpiryDate: "",
      });
    }
  }, [isOpen]);

  if (!isOpen || !selectedUser) return null;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await onCreate({
      userId: selectedUser._id,
      ...form,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full overflow-y-auto max-h-[90dvh] max-w-2xl rounded-2xl bg-slate-900 p-8 text-white">
        <h2 className="mb-6 text-2xl font-bold">
          Create Service for {selectedUser.name}
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-gray-400">
              Project Type
            </label>
            <select
              name="projectType"
              value={form.projectType}
              onChange={handleChange}
              className="w-full rounded bg-slate-800 p-3"
              required
            >
              <option value="">Select Project Type</option>
              <option value="WEBSITE">Website</option>
              <option value="MOBILE_APP">Mobile App</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-gray-400">
              Project Details
            </label>
            <input
              name="projectDetails"
              value={form.projectDetails}
              onChange={handleChange}
              placeholder="Example: E-commerce platform"
              className="w-full rounded bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Domain Start Date
            </label>
            <input
              type="date"
              name="domainStartDate"
              value={form.domainStartDate}
              onChange={handleChange}
              className="w-full rounded bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Domain Expiry Date
            </label>
            <input
              type="date"
              name="domainExpiryDate"
              value={form.domainExpiryDate}
              onChange={handleChange}
              className="w-full rounded bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Hosting Expiry Date
            </label>
            <input
              type="date"
              name="hostingExpiryDate"
              value={form.hostingExpiryDate}
              onChange={handleChange}
              className="w-full rounded bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Maintenance Expiry Date
            </label>
            <input
              type="date"
              name="maintenanceExpiryDate"
              value={form.maintenanceExpiryDate}
              onChange={handleChange}
              className="w-full rounded bg-slate-800 p-3"
            />
          </div>

          <div className="mt-4 flex justify-end gap-3 md:col-span-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded bg-gray-600 px-4 py-2"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded bg-blue-600 px-6 py-2"
            >
              Create Service
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}