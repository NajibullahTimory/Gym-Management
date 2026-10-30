const payments = [
  {
    id: 1,
    member: "Ahmad",
    plan: "3 Months",
    amount: "4000 AFN",
    date: "2026-08-05"
  },
  {
    id: 2,
    member: "Farid",
    plan: "1 Month",
    amount: "1500 AFN",
    date: "2026-08-06"
  },
  {
    id: 3,
    member: "Sami",
    plan: "6 Months",
    amount: "7000 AFN",
    date: "2026-08-07"
  }
];


function PaymentTable() {

  return (
    <div className=" bg-[#325E6A] rounded-2xl p-6 mt-8">

      <h2 className="text-white text-xl font-bold mb-5">
        Recent Payments
      </h2>


      <table className="w-full text-left text-gray-300">

        <thead>
          <tr className="border-b border-slate-700">

            <th className="py-3">
              Member
            </th>

            <th>
              Plan
            </th>

            <th>
              Amount
            </th>

            <th>
              Date
            </th>

          </tr>
        </thead>


        <tbody>

          {payments.map((payment)=>(
            <tr
              key={payment.id}
              className="border-b border-slate-800"
            >

              <td className="py-3">
                {payment.member}
              </td>

              <td>
                {payment.plan}
              </td>

              <td>
                {payment.amount}
              </td>

              <td>
                {payment.date}
              </td>

            </tr>
          ))}

        </tbody>


      </table>


    </div>
  );
}


export default PaymentTable;