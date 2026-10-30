
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

// نمایش نمدار هزینه
const data = [
  {
    month: "Jan",
    expense: 2000
  },
  {
    month: "Feb",
    expense: 3500
  },
  {
    month: "Mar",
    expense: 2500
  },
  {
    month: "Apr",
    expense: 4000
  },
  {
    month: "May",
    expense: 3000
  },
  {
    month: "Jun",
    expense: 4500
  }
];


function ExpenseCharts() {

  return (
    <div
      className="bg-slate-900 rounded-2xl shadow-lg p-6 w-full"
      style={{ height: "420px" }}
    >

      <h2 className="text-white text-xl font-bold mb-5">
        Monthly Expenses
      </h2>


      <ResponsiveContainer width="100%" height="85%">

        <LineChart data={data}>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#334155"
          />

          <XAxis
            dataKey="month"
            stroke="#94a3b8"
          />

          <YAxis
            stroke="#94a3b8"
          />

          <Tooltip />


          <Line
            type="monotone"
            dataKey="expense"
            stroke="#ef4444"
            strokeWidth={4}
            dot={{ r: 5 }}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}


export default ExpenseCharts;