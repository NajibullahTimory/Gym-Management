import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { getMembers, deleteMember, updateMember } from "@/utils/storge";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";



function MembersTable() {

  const [members, setMembers] = useState([]);

  const [open, setOpen] = useState(false);

  const [selectedMember, setSelectedMember] = useState(null);



  useEffect(() => {

    const data = getMembers();
    setMembers(data);

  }, []);


  function handleDelete(id) {

    const updatedMembers = deleteMember(id);

    setMembers(updatedMembers);
  }

  function handleEdit(member) {

    setSelectedMember(member);

    setOpen(true);
  }



  function handleUpdate() {

    const updated = updateMember(selectedMember);

    setMembers(updated);

    setOpen(false);

  }

return (

<div className="bg-[#325E6A] rounded-xl p-6 mt-6">

<Dialog open={open} onOpenChange={setOpen}>

<DialogContent className="bg-slate-900 text-white">

<DialogHeader>
<DialogTitle>
Edit Member
</DialogTitle>
</DialogHeader>


{selectedMember && (

<div className="space-y-4">

<Input value={selectedMember.name} onChange={(e) =>setSelectedMember({...selectedMember,name: e.target.value})}/>

<Input value={selectedMember.phone} onChange={(e) => setSelectedMember({...selectedMember,phone: e.target.value})}/>

<Input type="number" value={selectedMember.age} onChange={(e) => setSelectedMember({...selectedMember, age: e.target.value})}/>

<Select value={selectedMember.plan} onValueChange={(value) => setSelectedMember({...selectedMember,plan: value})}>

                <SelectTrigger className="bg-slate-800 text-white">
                  <SelectValue placeholder="Select Plan" />
                </SelectTrigger>


                <SelectContent>

                  <SelectItem value="1 Month">
                    1 Month
                  </SelectItem>


                  <SelectItem value="3 Months">
                    3 Months
                  </SelectItem>


                  <SelectItem value="6 Months">
                    6 Months
                  </SelectItem>


                  <SelectItem value="12 Months">
                    12 Months
                  </SelectItem>


                </SelectContent>

              </Select>



              <Select
                value={selectedMember.status}
                onValueChange={(value) =>
                  setSelectedMember({
                    ...selectedMember,
                    status: value
                  })
                }
              >

                <SelectTrigger className="bg-slate-800 text-white">

                  <SelectValue placeholder="Status" />

                </SelectTrigger>


                <SelectContent>

                  <SelectItem value="Active">
                    Active
                  </SelectItem>


                  <SelectItem value="Expired">
                    Expired
                  </SelectItem>


                </SelectContent>


              </Select>



              <Input
                type="date"
                value={selectedMember.date}
                onChange={(e) =>
                  setSelectedMember({
                    ...selectedMember,
                    date: e.target.value
                  })
                }
              />
              <Button
                onClick={handleUpdate}
                className="bg-blue-600"
              >
                Save Changes
              </Button>


            </div>

          )}


        </DialogContent>

      </Dialog>
      <h2 className="text-xl text-white font-bold mb-5">
        Members List
      </h2>



      <div className="overflow-x-auto ">


        <table className="w-full text-white ">


          <thead>

            <tr className="border-b border-slate-700">


              <th className="p-3 text-left">
                Name
              </th>


              <th className="p-3 text-left">
                Phone
              </th>


              <th className="p-3 text-left">
                Plan
              </th>


              <th className="p-3 text-left">
                Status
              </th>


              <th className="p-3 text-left">
                Actions
              </th>


            </tr>

          </thead>

          <tbody>


            {
              members.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center p-5 text-gray-400"
                  >
                    No Members Found
                  </td>

                </tr>


              ) : (


                members.map((member) => (

                  <tr
                    key={member.id}
                    className="border-b border-slate-800"
                  >


                    <td className="p-3">
                      {member.name}
                    </td>


                    <td className="p-3">
                      {member.phone}
                    </td>


                    <td className="p-3">
                      {member.plan}
                    </td>


                    <td className="p-3">

                      <span
                        className={
                          member.status === "Active"
                            ? "text-green-400"
                            : "text-red-400"
                        }
                      >
                        {member.status}
                      </span>

                    </td>



                    <td className="p-3">
                      <button
                        onClick={() => handleDelete(member.id)} className=" bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg">
                        Delete
                      </button>

                      <button
                        onClick={() => handleEdit(member)} className=" bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-lg">
                        Edit</button>
                    </td>

                  </tr>
                ))

)
}
      </tbody>
    </table>
  </div>
</div>

  );

}


export default MembersTable;