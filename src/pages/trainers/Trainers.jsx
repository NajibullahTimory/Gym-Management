 import { useEffect, useState } from "react";

const TRAINERS_KEY = "gym_trainers";

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    specialty: "",
    salary: "",
    startDate: "",
    status: "Active",
  });

  useEffect(() => {
    const data = localStorage.getItem(TRAINERS_KEY);

    if (data) {
      setTrainers(JSON.parse(data));
    }
  }, []);

  const saveTrainers = (data) => {
    localStorage.setItem(
      TRAINERS_KEY,
      JSON.stringify(data)
    );

    setTrainers(data);
  };

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      specialty: "",
      salary: "",
      startDate: "",
      status: "Active",
    });

    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      form.name === "" ||
      form.phone === "" ||
      form.specialty === "" ||
      form.salary === ""
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingId !== null) {
      const updated = trainers.map((trainer) => {
        if (trainer.id === editingId) {
          return {
            ...trainer,
            name: form.name,
            phone: form.phone,
            specialty: form.specialty,
            salary: Number(form.salary),
            startDate: form.startDate,
            status: form.status,
          };
        }

        return trainer;
      });

      saveTrainers(updated);
    } else {
      const newTrainer = {
        id: Date.now(),
        name: form.name,
        phone: form.phone,
        specialty: form.specialty,
        salary: Number(form.salary),
        startDate: form.startDate,
        status: form.status,
      };

      saveTrainers([
        ...trainers,
        newTrainer,
      ]);
    }

    resetForm();
  };

  const handleEdit = (trainer) => {
    setEditingId(trainer.id);

    setForm({
      name: trainer.name,
      phone: trainer.phone,
      specialty: trainer.specialty,
      salary: String(trainer.salary),
      startDate: trainer.startDate,
      status: trainer.status,
    });
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this trainer?"
    );

    if (!confirmDelete) {
      return;
    }

    const updated = trainers.filter(
      (trainer) => trainer.id !== id
    );

    saveTrainers(updated);
  };

  const filteredTrainers = trainers.filter((trainer) => {
    const text = search.toLowerCase();

    return (
      trainer.name.toLowerCase().includes(text) ||
      trainer.phone.toLowerCase().includes(text) ||
      trainer.specialty.toLowerCase().includes(text)
    );
  });

  return (
    <div className="min-h-screen p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          Trainers
        </h1>

        <p className="mt-2 text-slate-400">
          Manage gym trainers
        </p>
      </div>

      <div className="mb-8 rounded-2xl bg-[#325E6A] p-6">
        <h2 className="mb-6 text-xl font-semibold text-white">
          {editingId !== null
            ? "Edit Trainer"
            : "Add Trainer"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Trainer name"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            />
          </div>
 <div>
            <label className="mb-2 block text-sm text-slate-300">
              Phone
            </label>

            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="07XXXXXXXX"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Specialty
            </label>

            <input
              type="text"
              name="specialty"
              value={form.specialty}
              onChange={handleChange}
              placeholder="Bodybuilding"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Salary (AFN)
            </label>

            <input
              type="text"
              name="salary"
              value={form.salary}
              onChange={handleChange}
              placeholder="15000"
              inputMode="numeric"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Start Date
            </label>

            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            />
          </div>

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

          <div className="flex gap-3 md:col-span-2 ">
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
            >
              {editingId !== null
                ? "Update Trainer"
                : "Add Trainer"}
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

      <div className="mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search trainer..."
          className="w-full rounded-xl bg-slate-800 px-5 py-3 text-white outline-none"
        />
      </div>

      <div className="rounded-2xl bg-[#325E6A] p-6">
        <h2 className="mb-6 text-xl font-semibold text-white">
          Trainer List
        </h2>

        {filteredTrainers.length === 0 ? (
          <div className="py-10 text-center text-slate-400">
            No trainers found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700 text-left text-slate-400">
                  <th className="px-4 py-3">
                    Name
                  </th>

                  <th className="px-4 py-3">
                    Phone
                  </th>

                  <th className="px-4 py-3">
                    Specialty
                  </th>
 <th className="px-4 py-3">
                    Salary
                  </th>

                  <th className="px-4 py-3">
                    Status
                  </th>

                  <th className="px-4 py-3">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredTrainers.map((trainer) => (
                  <tr
                    key={trainer.id}
                    className="border-b border-slate-700"
                  >
                    <td className="px-4 py-4 text-white">
                      {trainer.name}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {trainer.phone}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {trainer.specialty}
                    </td>

                    <td className="px-4 py-4 text-white">
                      {Number(
                        trainer.salary
                      ).toLocaleString()}{" "}
                      AFN
                    </td>

                    <td className="px-4 py-4">
                      {trainer.status}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(trainer)
                          }
                          className="rounded-lg bg-blue-500/10 px-3 py-2 text-blue-400"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(trainer.id)
                          }
                          className="rounded-lg bg-red-500/10 px-3 py-2 text-red-400"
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

export default Trainers;