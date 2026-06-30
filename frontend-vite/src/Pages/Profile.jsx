import { useEffect, useState } from "react";
import axios from "../axios";
// const API = "http://localhost:5000";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    email: "",
    mobile: "",
    organization: "",
  });
  const formatFullDate = (dateString) => {
  if (!dateString) return "—";

  const date = new Date(dateString);

  const day = date.getDate();
  const year = date.getFullYear();

  const month = date.toLocaleString("en-US", { month: "long" });
  const weekday = date.toLocaleString("en-US", { weekday: "long" });

  // Add ordinal suffix (st, nd, rd, th)
  const getOrdinal = (n) => {
    if (n > 3 && n < 21) return "th";
    switch (n % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return `${day}${getOrdinal(day)} ${month} ${year}, ${weekday}`;
};
  // 🔐 Fetch Profile
  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await axios.get("/api/user/profile");

        const serviceRes = await axios.get("/api/user/services");


        setUser(profileRes.data);
        setServices(serviceRes.data);

        setForm({
          email: profileRes.data.email || "",
          mobile: profileRes.data.mobile || "",
          organization: profileRes.data.organization || "",
        });

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ✏ Update Profile
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        "/api/user/profile",
        form
      );

      setUser(res.data.user);
      alert("Profile Updated Successfully");

    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  if (loading) {
    return <div className="text-white p-10">Loading...</div>;
  }

  return (
  <div className="min-h-screen bg-slate-950 text-white px-4 sm:px-6 lg:px-10 py-10 mt-10 md:mt-16">
    
    <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">
      
      {/* ================= PROFILE SECTION ================= */}
      <div className="lg:col-span-1">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-xl p-6 sm:p-8">
          
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">
            My Profile
          </h1>

          <form onSubmit={handleUpdate} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm text-slate-400 mb-1">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm text-slate-400 mb-1">
                Mobile
              </label>
              <input
                type="text"
                value={form.mobile}
                onChange={(e) =>
                  setForm({ ...form, mobile: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
            </div>

            {/* Organization */}
            <div>
              <label className="block text-sm text-slate-400 mb-1">
                Organization
              </label>
              <input
                type="text"
                value={form.organization}
                onChange={(e) =>
                  setForm({ ...form, organization: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/20"
            >
              Update Profile
            </button>
          </form>
        </div>
      </div>

      {/* ================= SERVICES SECTION ================= */}
      <div className="lg:col-span-2">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">
          My Services
        </h2>

        {services.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-400">
            No services found.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
  {services.map((service) => {

    const today = new Date();
    const domainExpired =
      service.domainExpiryDate &&
      new Date(service.domainExpiryDate) < today;

    return (
      <div
        key={service._id}
        className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800 rounded-3xl p-6 shadow-xl hover:shadow-blue-600/20 hover:-translate-y-1 transition-all duration-300"
      >
        {/* Top Accent Bar */}
        <div className="absolute top-0 left-0 w-full h-1 rounded-t-3xl bg-gradient-to-r from-blue-600 to-purple-600" />

        {/* Header */}
        <div className="flex justify-between items-start mb-5">
          <div>
            <h3 className="text-xl font-bold text-white">
              {service.projectType}
            </h3>
            <p className="text-sm text-slate-400 mt-1 line-clamp-2">
              {service.projectDetails}
            </p>
          </div>

          {/* Status Badge */}
          <span
            className={`text-xs px-3 py-1 rounded-full font-semibold ${
              domainExpired
                ? "bg-red-500/20 text-red-400"
                : "bg-green-500/20 text-green-400"
            }`}
          >
            {domainExpired ? "Expired" : "Active"}
          </span>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 gap-3 text-sm">

          {[
            {
              label: "🌐 Domain Start",
              value: service.domainStartDate,
            },
            {
              label: "📅 Domain Expiry",
              value: service.domainExpiryDate,
            },
            {
              label: "🖥 Hosting Expiry",
              value: service.hostingExpiryDate,
            },
            {
              label: "🛠 Maintenance Expiry",
              value: service.maintenanceExpiryDate,
            },
          ].map((item, index) => {

            const expired =
              item.value && new Date(item.value) < today;

            return (
              <div
  key={index}
  className="grid grid-cols-2 items-center bg-slate-800/60 rounded-xl px-4 py-3 gap-4"
>
  <span className="text-slate-400 text-sm">
    {item.label}
  </span>

  <span
    className={`text-sm text-right font-medium leading-snug ${
      expired ? "text-red-400" : "text-slate-200"
    }`}
  >
    {item.value ? formatFullDate(item.value) : "—"}
  </span>
</div>
            );
          })}

        </div>
      </div>
    );
  })}
</div>
        )}
      </div>

    </div>
  </div>
);
}