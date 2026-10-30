 import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { addMember } from "@/utils/storge";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { UserPlus } from "lucide-react";


const memberSchema = z.object({
  name: z.string().min(3, "Name is required"),
  phone: z.string().min(10, "Phone is required"),
  age: z.string().min(1, "Age is required"),
});


function AddMember() {

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(memberSchema),
  });


  function onSubmit(data) {

  const newMember = {
    id: Date.now(),
    name: data.name,
    phone: data.phone,
    age: data.age,
    plan: data.plan || "Not Selected",
    date: data.date,
    status: data.status || "Active",
  };

  addMember(newMember);

  console.log(newMember);

  reset();
}


  return (

    <div className="p-6 h-screen">

      <div className="flex items-center gap-3 mb-8">

        <UserPlus
          size={32}
          className="text-blue-500"
        />

        <h1 className="text-3xl font-bold text-white">
          Add New Member
        </h1>

      </div>


      <Card className="bg-[#325E6A] border-slate-800">

        <CardHeader>

          <CardTitle className="text-white">
            Member Information
          </CardTitle>

        </CardHeader>


        <CardContent>


          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >


            <div>

              <Input
                placeholder="Full Name"
                {...register("name")}
                className="bg-slate-800 border-slate-700 text-white"
              />

              {errors.name && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}

            </div>



            <Input
              placeholder="Phone Number"
              {...register("phone")}
              className="bg-slate-800 border-slate-700 text-white"
            />



            <Input
              type="number"
              placeholder="Age"
              {...register("age")}
              className="bg-slate-800 border-slate-700 text-white"
            />



            <Select
              onValueChange={(value) =>
                setValue("plan", value)
              }
            >

              <SelectTrigger className="bg-slate-800 border-slate-700 text-white">

                <SelectValue placeholder="Membership Plan" />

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



            <Input
              type="date"
              {...register("date")}
              className="bg-slate-800 border-slate-700 text-white"
            />



            <Select
              onValueChange={(value) =>
                setValue("status", value)
              }
            >

              <SelectTrigger className="bg-slate-800 border-slate-700 text-white">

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
            <Button
              type="submit"
              className="md:col-span-2 bg-slate-900 hover:bg-slate-700 py-6"
            >

              Save Member

            </Button>


          </form>


        </CardContent>


      </Card>


    </div>

  );
}


export default AddMember;