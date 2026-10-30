import FinanceCharts from "../../components/charts/FinanceCharts";
import PaymentTable from "../../components/table/PaymentTable";


function Reports() {

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-white">
        Reports
      </h1>


      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">


        <div className="bg-[#325E6A] rounded-xl p-5 shadow">

          <h3 className="text-gray-400">
            Total Income
          </h3>

          <p className="text-2xl font-bold text-white mt-2">
            45,000 AFN
          </p>

        </div>



        <div className="bg-[#325E6A] rounded-xl p-5 shadow">

          <h3 className="text-gray-400">
            Total Expense
          </h3>

          <p className="text-2xl font-bold text-white mt-2">
            15,000 AFN
          </p>

        </div>



        <div className="bg-[#325E6A] rounded-xl p-5 shadow">

          <h3 className="text-gray-400">
            Net Profit
          </h3>

          <p className="text-2xl font-bold text-green-400 mt-2">
            30,000 AFN
          </p>

        </div>


      </div>



      {/* Finance Chart */}

      <div className="mt-8 w-full">

        <FinanceCharts />

      </div>



      {/* Payment Table */}

      <div className="mt-8 w-full">

        <PaymentTable />

      </div>


    </div>
  );
}


export default Reports;