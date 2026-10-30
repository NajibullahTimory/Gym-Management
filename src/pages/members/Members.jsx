import MembersTable from "../../components/table/MembersTable";
import { Link } from "react-router-dom";
function Members() {

  return (
    <div className="p-6">


      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between gap-4 items-center">


        <h1 className="text-3xl font-bold text-white">
          Members
        </h1>


        <Link
          to="/add-member"
          className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl text-white transition"
        >
          + Add Member
        </Link>


      </div>



      {/* Search */}

      <div className="mt-6">

        <input
          type="text" 
          placeholder="Search member..."
          className="w-full md:w-96 bg-[#325E6A] backdrop-blur-2xl text-white px-4 py-3 rounded-xl outline-none border border-slate-700 focus:border-[#90CAF9]"
        />

      </div>




      {/* Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">


        <div className="bg-[#325E6A] hover:border-[#90CAF9] hover:bg-[#316e7f] hover:scale-102 rounded-xl p-5">

          <p className="text-gray-400">
            Total Members
          </p>

          <h2 className="text-3xl font-bold text-white mt-2">
            250
          </h2>

        </div>



        <div className="bg-[#325E6A] rounded-xl p-5">

          <p className="text-gray-400">
            Active Members
          </p>

          <h2 className="text-3xl font-bold text-green-400 mt-2">
            220
          </h2>

        </div>



        <div className="bg-[#325E6A] rounded-xl p-5">

          <p className="text-gray-400">
            Expired Members
          </p>

          <h2 className="text-3xl font-bold text-red-400 mt-2">
            30
          </h2>

        </div>


      </div>




      {/* Members Table */}

      <div className="mt-8 ">

        <MembersTable />

      </div>


    </div>
  );
}


export default Members;