 import { useEffect, useState } from "react";
import {
  getMembershipPlans,
  addMembershipPlan,
  updateMembershipPlan,
  deleteMembershipPlan,
} from "@/utils/storge";

const MembershipPlans = () => {
  const [plans, setPlans] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    duration: "",
    price: "",
    description: "",
    status: "Active",
  });

  useEffect(() => {
    const storedPlans = getMembershipPlans();

    setPlans(storedPlans);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm({
      name: "",
      duration: "",
      price: "",
      description: "",
      status: "Active",
    });

    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      form.name.trim() === "" ||
      form.duration.trim() === "" ||
      form.price.trim() === ""
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    const planData = {
      name: form.name.trim(),
      duration: form.duration.trim(),
      price: Number(form.price),
      description: form.description.trim(),
      status: form.status,
    };

    if (editingId !== null) {
      const updatedPlan = {
        id: editingId,
        ...planData,
      };

      const updatedPlans = updateMembershipPlan(updatedPlan);

      setPlans(updatedPlans);
    } else {
      const newPlan = {
        id: Date.now(),
        ...planData,
      };

      const updatedPlans = addMembershipPlan(newPlan);

      setPlans(updatedPlans);
    }

    resetForm();
  };

  const handleEdit = (plan) => {
    setEditingId(plan.id);

    setForm({
      name: plan.name || "",
      duration: plan.duration || "",
      price: String(plan.price || ""),
      description: plan.description || "",
      status: plan.status || "Active",
    });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this membership plan?"
    );

    if (!confirmed) {
      return;
    }

    const updatedPlans = deleteMembershipPlan(id);

    setPlans(updatedPlans);

    if (editingId === id) {
      resetForm();
    }
  };

  const filteredPlans = plans.filter((plan) => {
    const searchText = search.toLowerCase();

    return (
      plan.name.toLowerCase().includes(searchText) ||
      plan.duration.toLowerCase().includes(searchText)
    );
  });

  const activePlans = plans.filter(
    (plan) => plan.status === "Active"
  );

  const inactivePlans = plans.filter(
    (plan) => plan.status === "Inactive"
  );

  return (
    <div className="min-h-screen p-6 " >

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white ">
          Membership Plans
        </h1>

        <p className="mt-2 text-slate-400">
          Manage gym membership plans
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">

        <div className="rounded-2xl bg-[#325E6A] p-6">
          <p className="text-sm text-slate-400">
            Total Plans
          </p>

          <h2 className="mt-2 text-3xl font-bold text-white ">
            {plans.length}
          </h2>
        </div>

        <div className="rounded-2xl bg-[#325E6A] p-6 ">
          <p className="text-sm text-slate-400">
            Active Plans
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-400">
            {activePlans.length}
          </h2>
        </div>

        <div className="rounded-2xl bg-[#325E6A] p-6">
          <p className="text-sm text-slate-400">
            Inactive Plans
          </p>

          <h2 className="mt-2 text-3xl font-bold text-red-400">
            {inactivePlans.length}
          </h2>
        </div>

      </div>

      {/* Add / Edit Form */}
      <div className="mb-8 rounded-2xl bg-[#325E6A] p-6">
 <h2 className="mb-6 text-xl font-semibold text-white">
          {editingId !== null
            ? "Edit Membership Plan"
            : "Add Membership Plan"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Plan Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Basic"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Duration */}
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Duration
            </label>

            <input
              type="text"
              name="duration"
              value={form.duration}
              onChange={handleChange}
              placeholder="30 Days"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Price */}
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Price (AFN)
            </label>

            <input
              type="text"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="1500"
              inputMode="numeric"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Status */}
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Status
            </label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>
            </select>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-slate-300">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Membership plan description..."
              rows={3}
              className="w-full resize-none rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 md:col-span-2">

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
            >
              {editingId !== null
                ? "Update Plan"
                : "Add Plan"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl bg-slate-600 px-6 py-3 font-semibold text-white"
              >
                Cancel
              </button>
            )}

          </div>

        </form>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search membership plan..."
          className="w-full rounded-xl bg-slate-800 px-5 py-3 text-white outline-none placeholder:text-slate-500"
        />
      </div>

      {/* Plans Table */}
      <div className="rounded-2xl bg-[#325E6A] p-6">
 <h2 className="mb-6 text-xl font-semibold text-white">
          Membership Plans
        </h2>

        {filteredPlans.length === 0 ? (
          <div className="py-10 text-center text-slate-400">
            No membership plans found.
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b border-slate-700 text-left text-sm text-slate-400">

                  <th className="px-4 py-3">
                    Plan
                  </th>

                  <th className="px-4 py-3">
                    Duration
                  </th>

                  <th className="px-4 py-3">
                    Price
                  </th>

                  <th className="px-4 py-3">
                    Description
                  </th>

                  <th className="px-4 py-3">
                    Status
                  </th>

                  <th className="px-4 py-3">
                    Actions
                  </th>

                </tr>
              </thead>

              <tbody>

                {filteredPlans.map((plan) => (
                  <tr
                    key={plan.id}
                    className="border-b border-slate-700"
                  >

                    <td className="px-4 py-4 font-medium text-white">
                      {plan.name}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {plan.duration}
                    </td>

                    <td className="px-4 py-4 font-semibold text-white">
                      {Number(plan.price).toLocaleString()}{" "}
                      AFN
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {plan.description || "-"}
                    </td>

                    <td className="px-4 py-4">

                      <span
                        className={
                          plan.status === "Active"
                            ? "rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400"
                            : "rounded-full bg-red-500/10 px-3 py-1 text-xs text-red-400"
                        }
                      >
                        {plan.status}
                      </span>

                    </td>

                    <td className="px-4 py-4">

                      <div className="flex gap-2">

                        <button
                          type="button"
                          onClick={() => handleEdit(plan)}
                          className="rounded-lg bg-blue-500/10 px-3 py-2 text-sm text-blue-400"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(plan.id)}
                          className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
};

export default MembershipPlans;