import { useEffect, useState } from "react";
import { getExpenses, addExpense, deleteExpense, updateExpense, } from "@/utils/storge";


const Expenses = () => {
    const [expenses, setExpenses] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({

        title: "", amount: "", category: "", date:
            new Date().toISOString().split("T")[0], description: "",

    });

    useEffect(() => { setExpenses(getExpenses()); }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({ ...prev, [name]: value, }));
    };

    const handleSubmit = (e) => {
        e.preventDefault(); if (!form.title || !form.amount || !form.category) {
            alert("Please fill in all required fields.");
            return;
        } if (editingId) {
            const updatedExpense = {
                id: editingId, title: form.title, amount: Number(form.amount), category: form.category, date: form.date, description: form.description,
            };
            const updatedExpenses = updateExpense(updatedExpense); setExpenses(updatedExpenses); setEditingId(null);
        }
        else {
            const newExpense = { id: Date.now(), title: form.title, amount: Number(form.amount), category: form.category, date: form.date, description: form.description, }; const updatedExpenses = addExpense(newExpense); setExpenses(updatedExpenses);
        }
        resetForm();

    };


    const handleEdit = (expense) => {
        setEditingId(expense.id);
        setForm({
            title: expense.title, amount: String(expense.amount), category: expense.category, date: expense.date, description: expense.description || "",

        });
    };

    const handleDelete = (id) => {
        const updatedExpenses = deleteExpense(id); setExpenses(updatedExpenses);

        if (editingId === id) {
            setEditingId(null); resetForm();
        }
    };
    const resetForm = () => { setForm({ title: "", amount: "", category: "", date: new Date().toISOString().split("T")[0], description: "", }); };
    const handleCancelEdit = () => { setEditingId(null); resetForm(); };
    const totalExpenses = expenses.reduce((total, expense) => total + Number(expense.amount), 0);
    return (<div className="min-h-screen p-6">
        {/* Header */}
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-white"> Expenses </h1> <p className="mt-2 text-slate-400"> Manage your gym expenses </p>

        </div> {/* Total Expenses */}
        <div className="mb-8 rounded-2xl bg-[#325E6A] p-6 shadow-lg">
            <p className="text-sm text-slate-400"> Total Expenses </p>
            <h2 className="mt-2 text-3xl font-bold text-white"> {totalExpenses.toLocaleString()} AFN </h2>
        </div>
        {/* Add / Edit Expense */}
        <div className="mb-8 rounded-2xl bg-[#325E6A] p-6 shadow-lg">
            <h2 className="mb-6 text-xl font-semibold text-white"> {editingId ? "Edit Expense" : "Add Expense"} </h2> <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2" >
                {/* Title */}
                <div> <label className="mb-2 block text-sm text-slate-300">
                    Expense Title </label> <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Electricity bill" className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                </div>
                {/* Amount */}
                <div>
                    <label className="mb-2 block text-sm text-slate-300"> Amount (AFN) </label>
                    <input type="text" name="amount" value={form.amount} onChange={handleChange} placeholder="5000" inputMode="numeric" className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                </div>
                {/* Category */}
                <div>
                    <label className="mb-2 block text-sm text-slate-300"> Category </label>
                    <select name="category" value={form.category} onChange={handleChange} className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none" >
                        <option value=""> Select category </option>
                        <option value="Electricity"> Electricity </option>
                        <option value="Water"> Water </option>
                        <option value="Rent"> Rent </option>
                        <option value="Equipment"> Equipment </option>
                        <option value="Salary"> Salary </option>
                        <option value="Maintenance"> Maintenance </option>
                        <option value="Other"> Other </option>
                    </select> </div>
                {/* Date */}
                <div>
                    <label className="mb-2 block text-sm text-slate-300"> Date </label>
                    <input type="date" name="date"
                        value={form.date}
                        onChange={handleChange}
                        className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none" />
                </div>
                {/* Description */}
                <div className="md:col-span-2">
                    <label className="mb-2 block text-sm text-slate-300"> Description </label>
                    <textarea name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Optional description..." rows={3} className="w-full resize-none rounded-xl bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                </div>
                {/* Buttons */}
                <div className="flex gap-3 md:col-span-2">
                    <button type="submit" className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700" >

                        {editingId ? "Update Expense" : "Add Expense"}
                    </button> {editingId && (
                        <button type="button" onClick={handleCancelEdit} className="rounded-xl bg-slate-600 px-6 py-3 font-semibold text-white transition hover:bg-slate-700" > Cancel </button>
                    )}
                </div>
            </form>
        </div>
        {/* Expense History */}
        <div className="rounded-2xl bg-[#325E6A] p-6 shadow-lg">
            <h2 className="mb-6 text-xl font-semibold text-white"> Expense History </h2>
            {expenses.length === 0 ? (<div className="py-10 text-center text-slate-400"> No expenses found. </div>)
                : (<div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-700 text-sm text-slate-400">
                                <th className="px-4 py-3"> Title </th>
                                <th className="px-4 py-3"> Category </th>
                                <th className="px-4 py-3"> Amount </th>
                                <th className="px-4 py-3"> Date </th>
                                <th className="px-4 py-3"> Action </th>
                            </tr>
                        </thead>
                        <tbody>
                            {expenses.map((expense) => (
                                <tr key={expense.id} className="border-b border-slate-700" >
                                    <td className="px-4 py-4 text-white"> {expense.title} </td>
                                    <td className="px-4 py-4 text-slate-300"> {expense.category} </td>
                                    <td className="px-4 py-4 font-semibold text-red-400"> {Number(expense.amount).toLocaleString()} AFN </td>
                                    <td className="px-4 py-4 text-slate-300"> {expense.date} </td>
                                    <td className="px-4 py-4">
                                        <div className="flex gap-2">
                                            <button type="button" onClick={() => handleEdit(expense)} className="rounded-lg bg-blue-500/10 px-3 py-2 text-sm font-medium text-blue-400 transition hover:bg-blue-500/20" > Edit </button> <button type="button" onClick={() => handleDelete(expense.id)} className="rounded-lg bg-red-500/10 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/20" > Delete </button> </div> </td> </tr>))} </tbody> </table> </div>)} </div> </div>);
}; export default Expenses;