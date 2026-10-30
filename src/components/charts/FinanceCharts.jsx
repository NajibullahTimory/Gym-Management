import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";


const data = [
  {
    month: "Jan",
    income: 4000,
    expense: 2000
  },
  {
    month: "Feb",
    income: 5000,
    expense: 2500
  },
  {
    month: "Mar",
    income: 7000,
    expense: 3000
  },
  {
    month: "Apr",
    income: 6000,
    expense: 3500
  },
  {
    month: "May",
    income: 9000,
    expense: 4000
  },
  {
    month: "Jun",
    income: 10000,
    expense: 4500
  }
];


function FinanceCharts() {

  return (
    <div
      className=" bg-[#255463] rounded-2xl shadow-lg p-6 w-full"
      style={{ height: "420px" }}
    >

      <h2 className="text-white text-xl font-bold mb-5">
        Income & Expenses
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


          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "none",
              borderRadius: "10px",
              color: "white"
            }}
          />


          {/* Income Line */}
          <Line
            type="monotone"
            dataKey="income"
            stroke="#3b82f6"
            strokeWidth={4}
            dot={{ r: 5 }}
          />


          {/* Expense Line */}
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


export default FinanceCharts;