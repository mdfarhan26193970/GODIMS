export default function UserServices({ services = [], onEdit, onDelete }) {
  return (
    <div className="mt-6 rounded-2xl bg-slate-800 p-6 shadow-xl">
      <h2 className="mb-4 text-xl font-semibold">User Services</h2>

      {services.length === 0 ? (
        <p className="text-slate-400">No services found.</p>
      ) : (
        services.map((service) => (
          <div key={service._id} className="mb-4 rounded-xl bg-slate-700 p-5">
            <h3 className="text-lg font-semibold">{service.projectType}</h3>

            <p className="mb-3 text-sm text-slate-400">
              {service.projectDetails}
            </p>

            <div className="grid grid-cols-1 gap-3 text-sm md:grid-cols-2">
              <p>
                <span className="text-slate-400">Domain Start:</span>{" "}
                {service.domainStartDate
                  ? new Date(service.domainStartDate).toLocaleDateString()
                  : "N/A"}
              </p>

              <p>
                <span className="text-slate-400">Domain Expiry:</span>{" "}
                {service.domainExpiryDate
                  ? new Date(service.domainExpiryDate).toLocaleDateString()
                  : "N/A"}
              </p>

              <p>
                <span className="text-slate-400">Hosting Expiry:</span>{" "}
                {service.hostingExpiryDate
                  ? new Date(service.hostingExpiryDate).toLocaleDateString()
                  : "N/A"}
              </p>

              <p>
                <span className="text-slate-400">Maintenance Expiry:</span>{" "}
                {service.maintenanceExpiryDate
                  ? new Date(service.maintenanceExpiryDate).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span
                className={`rounded px-2 py-1 text-xs ${
                  service.isVisible ? "bg-green-600" : "bg-red-600"
                }`}
              >
                {service.isVisible ? "Visible" : "Hidden"}
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(service)}
                  className="rounded-lg bg-yellow-600 px-3 py-1"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(service._id)}
                  className="rounded-lg bg-red-600 px-3 py-1"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}