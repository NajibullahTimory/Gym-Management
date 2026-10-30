 import { useEffect, useState } from "react";

const WORKOUT_KEY = "gym_workout_plans";
const MEMBERS_KEY = "gym_members";

const WorkoutPlans = () => {
  const [plans, setPlans] = useState([]);
  const [members, setMembers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    memberId: "",
    planName: "",
    goal: "Muscle Gain",
    duration: "",
    days: "",
    exercises: "",
    sets: "",
    reps: "",
    rest: "",
    notes: "",
  });

  useEffect(() => {
    const storedPlans = localStorage.getItem(WORKOUT_KEY);
    const storedMembers = localStorage.getItem(MEMBERS_KEY);

    if (storedPlans) {
      setPlans(JSON.parse(storedPlans));
    }

    if (storedMembers) {
      setMembers(JSON.parse(storedMembers));
    }
  }, []);

  const savePlans = (updatedPlans) => {
    localStorage.setItem(
      WORKOUT_KEY,
      JSON.stringify(updatedPlans)
    );

    setPlans(updatedPlans);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm({
      memberId: "",
      planName: "",
      goal: "Muscle Gain",
      duration: "",
      days: "",
      exercises: "",
      sets: "",
      reps: "",
      rest: "",
      notes: "",
    });

    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      form.memberId === "" ||
      form.planName.trim() === "" ||
      form.duration.trim() === "" ||
      form.exercises.trim() === ""
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    const planData = {
      memberId: form.memberId,
      planName: form.planName.trim(),
      goal: form.goal,
      duration: form.duration.trim(),
      days: form.days.trim(),
      exercises: form.exercises.trim(),
      sets: form.sets.trim(),
      reps: form.reps.trim(),
      rest: form.rest.trim(),
      notes: form.notes.trim(),
    };

    if (editingId !== null) {
      const updatedPlans = plans.map((plan) => {
        if (plan.id === editingId) {
          return {
            ...plan,
            ...planData,
          };
        }

        return plan;
      });

      savePlans(updatedPlans);
    } else {
      const newPlan = {
        id: Date.now(),
        ...planData,
      };

      savePlans([
        ...plans,
        newPlan,
      ]);
    }

    resetForm();
  };

  const handleEdit = (plan) => {
    setEditingId(plan.id);

    setForm({
      memberId: plan.memberId || "",
      planName: plan.planName || "",
      goal: plan.goal || "Muscle Gain",
      duration: plan.duration || "",
      days: plan.days || "",
      exercises: plan.exercises || "",
      sets: plan.sets || "",
      reps: plan.reps || "",
      rest: plan.rest || "",
      notes: plan.notes || "",
    });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this workout plan?"
    );

    if (!confirmed) {
      return;
    }

    const updatedPlans = plans.filter(
      (plan) => plan.id !== id
    );

    savePlans(updatedPlans);

    if (editingId === id) {
      resetForm();
    }
  };

  const getMemberName = (memberId) => {
    const member = members.find(
      (item) => String(item.id) === String(memberId)
    );

    if (!member) {
      return "Unknown Member";
    }

    return (
      member.name ||
      member.fullName ||
      "Unknown Member"
    );
  };

  const filteredPlans = plans.filter((plan) => {
    const searchText = search.toLowerCase();

    const memberName = getMemberName(
      plan.memberId
    ).toLowerCase();

    return (
      plan.planName
        .toLowerCase()
        .includes(searchText) ||
      plan.goal
        .toLowerCase()
        .includes(searchText) ||
      memberName.includes(searchText)
    );
  });

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
 <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          Workout Plans
        </h1>

        <p className="mt-2 text-slate-400">
          Create and manage workout plans for members
        </p>
      </div>

      {/* Add / Edit Workout Plan */}

      <div className="mb-8 rounded-2xl bg-[#325E6A] p-6">
        <h2 className="mb-6 text-xl font-semibold text-white">
          {editingId !== null
            ? "Edit Workout Plan"
            : "Create Workout Plan"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {/* Member */}

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Member
            </label>

            <select
              name="memberId"
              value={form.memberId}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value="">
                Select Member
              </option>

              {members.map((member) => (
                <option
                  key={member.id}
                  value={member.id}
                >
                  {member.name ||
                    member.fullName ||
                    "Member"}
                </option>
              ))}
            </select>
          </div>

          {/* Plan Name */}

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Plan Name
            </label>

            <input
              type="text"
              name="planName"
              value={form.planName}
              onChange={handleChange}
              placeholder="Beginner Muscle Gain"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Goal */}

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Goal
            </label>

            <select
              name="goal"
              value={form.goal}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value="Muscle Gain">
                Muscle Gain
              </option>

              <option value="Weight Loss">
                Weight Loss
              </option>

              <option value="Strength">
                Strength
              </option>

              <option value="Fitness">
                Fitness
              </option>
            </select>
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

          {/* Training Days */}

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Training Days
            </label>

            <input
              type="text"
              name="days"
              value={form.days}
              onChange={handleChange}
              placeholder="Sat, Mon, Wed"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Exercises */}

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Exercises
            </label>
 <input
              type="text"
              name="exercises"
              value={form.exercises}
              onChange={handleChange}
              placeholder="Bench Press, Squat, Lat Pulldown"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Sets */}

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Sets
            </label>

            <input
              type="text"
              name="sets"
              value={form.sets}
              onChange={handleChange}
              placeholder="4"
              inputMode="numeric"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Reps */}

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Reps
            </label>

            <input
              type="text"
              name="reps"
              value={form.reps}
              onChange={handleChange}
              placeholder="10 - 12"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Rest */}

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Rest
            </label>

            <input
              type="text"
              name="rest"
              value={form.rest}
              onChange={handleChange}
              placeholder="60 sec"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Notes */}

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-slate-300">
              Notes
            </label>

            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Additional instructions..."
              rows={3}
              className="w-full resize-none rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Buttons */}

          <div className="flex gap-3 md:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              {editingId !== null
                ? "Update Plan"
                : "Create Plan"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl bg-slate-600 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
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
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search workout plan or member..."
          className="w-full rounded-xl bg-slate-800 px-5 py-3 text-white outline-none placeholder:text-slate-500"
        />
      </div>

      {/* Plans */}

      <div className="rounded-2xl bg-[#325E6A] p-6">
        <h2 className="mb-6 text-xl font-semibold text-white">
          Workout Plan List
        </h2>

        {filteredPlans.length === 0 ? (
          <div className="py-10 text-center text-slate-400">
            No workout plans found.
 </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700 text-left text-sm text-slate-400">
                  <th className="px-4 py-3">
                    Member
                  </th>

                  <th className="px-4 py-3">
                    Plan
                  </th>

                  <th className="px-4 py-3">
                    Goal
                  </th>

                  <th className="px-4 py-3">
                    Duration
                  </th>

                  <th className="px-4 py-3">
                    Exercises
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
                      {getMemberName(
                        plan.memberId
                      )}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {plan.planName}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {plan.goal}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {plan.duration}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {plan.exercises}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(plan)
                          }
                          className="rounded-lg bg-blue-500/10 px-3 py-2 text-sm text-blue-400"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(plan.id)
                          }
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

export default WorkoutPlans;