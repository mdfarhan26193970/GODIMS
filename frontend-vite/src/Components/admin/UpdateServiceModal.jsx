import { useEffect, useState } from "react";

export default function UpdateServiceModal({
  isOpen,
  onClose,
  service,
  onUpdate,
}) {
  const [form, setForm] = useState({
    projectType: "",
    projectDetails: "",
    domainStartDate: "",
    domainExpiryDate: "",
    hostingExpiryDate: "",
    maintenanceExpiryDate: "",
    isVisible: true,
  });

  useEffect(() => {
    if (service) {
      setForm({
        projectType: service.projectType || "",
        projectDetails: service.projectDetails || "",
        domainStartDate: service.domainStartDate
          ? service.domainStartDate.slice(0, 10)
          : "",
        domainExpiryDate: service.domainExpiryDate
          ? service.domainExpiryDate.slice(0, 10)
          : "",
        hostingExpiryDate: service.hostingExpiryDate
          ? service.hostingExpiryDate.slice(0, 10)
          : "",
        maintenanceExpiryDate: service.maintenanceExpiryDate
          ? service.maintenanceExpiryDate.slice(0, 10)
          : "",
        isVisible: service.isVisible ?? true,
      });
    }
  }, [service]);

  if (!isOpen || !service) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(service._id, form);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 text-white w-full max-w-3xl rounded-2xl shadow-2xl p-6 overflow-y-auto max-h-[100vh]">
        <h2 className="text-2xl font-semibold mb-6">Update Service</h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="md:col-span-2 relative z-10">
            <label className="text-sm text-slate-400">
              Project Type
            </label>

            <select
              name="projectType"
              value={form.projectType}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 relative z-20 appearance-none"
            >
              <option value="">Select Project Type</option>
              <option value="WEBSITE">Website</option>
              <option value="MOBILE_APP">Mobile App</option>
            </select>
    </div>

          <div className="md:col-span-2">
            <label className="text-sm text-slate-400">Project Details</label>
            <textarea
              name="projectDetails"
              value={form.projectDetails}
              onChange={handleChange}
              rows="3"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
            />
          </div>

          <div>
            <label className="text-sm text-slate-400">Domain Start Date</label>
            <input
              type="date"
              name="domainStartDate"
              value={form.domainStartDate}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
            />
          </div>

          <div>
            <label className="text-sm text-slate-400">Domain Expiry Date</label>
            <input
              type="date"
              name="domainExpiryDate"
              value={form.domainExpiryDate}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
            />
          </div>

          <div>
            <label className="text-sm text-slate-400">Hosting Expiry Date</label>
            <input
              type="date"
              name="hostingExpiryDate"
              value={form.hostingExpiryDate}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
            />
          </div>

          <div>
            <label className="text-sm text-slate-400">Maintenance Expiry Date</label>
            <input
              type="date"
              name="maintenanceExpiryDate"
              value={form.maintenanceExpiryDate}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
            />
          </div>

          <div className="md:col-span-2 flex items-center gap-2">
            <input
              type="checkbox"
              name="isVisible"
              checked={form.isVisible}
              onChange={handleChange}
              className="w-4 h-4"
            />
            <label className="text-sm text-slate-400">Visible to User</label>
          </div>

          <div className="md:col-span-2 flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700"
            >
              Update Service
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}