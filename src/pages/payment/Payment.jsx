import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MdPayment, MdDelete } from "react-icons/md";

import {
  getMembers,
  addPayment,
  getPayments,
  deletePayment,
} from "@/utils/storge";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

// مقدار باید استرینگ باشد ادعقل باید ۱ کرکتر باشد
const paymentSchema = z.object({
  member: z.string().min(1, "Please select a member"),
  amount: z.string().min(1, "Please enter amount"),
  method: z.string().min(1, "Please select payment method"),
  date: z.string().min(1, "Please select date"),
  description: z.string().optional(),
});

function Payment() {
  const [members, setMembers] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    setMembers(getMembers());
    setPayments(getPayments());
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
  } = useForm({
    resolver: zodResolver(paymentSchema),
  });

  function onSubmit(data) {
    const newPayment = {
      id: Date.now(),
      member: data.member,
      amount: data.amount,
      method: data.method,
      date: data.date,
      description: data.description || "",
    };

    addPayment(newPayment);

    setPayments(getPayments());

    reset();
  }

  function handleDelete(id) {
    deletePayment(id);
    setPayments(getPayments());
  }

  const totalPayments = payments.reduce(
    (total, payment) =>
      total + Number(payment.amount || 0),
    0
  );

  return (
    <div className="p-6 space-y-6 ">

      {/* ================= NEW PAYMENT ================= */}

      <Card className='bg-[#325E6A]'>
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <MdPayment className="text-xl" />
            New Payment
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >

            {/* Member */}

            <div className="space-y-2 bg-[#325E6A]">
              <label className="text-white">
                Member
              </label>

              <Select
                onValueChange={(value) =>
                  setValue("member", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Member" />
                </SelectTrigger>

                <SelectContent>
                  {members.map((member) => (
                    <SelectItem
                      key={member.id}
                      value={member.name}
                    >
                      {member.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Amount */}

            <div className="space-y-2">
              <label className="text-white">
                Amount
              </label>

              <Input
                type="number"
                placeholder="Enter amount"
                {...register("amount")}
              />
            </div>

            {/* Payment Method */}

            <div className="space-y-2 bg-[#325E6A]">
              <label className="text-white">
                Payment Method
              </label>

              <Select
                onValueChange={(value) =>
                  setValue("method", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Method" />
                </SelectTrigger>
 <SelectContent>
                  <SelectItem value="Cash">
                    Cash
                  </SelectItem>

                  <SelectItem value="Card">
                    Card
                  </SelectItem>

                  <SelectItem value="Bank Transfer">
                    Bank Transfer
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date */}

            <div className="space-y-2">
              <label className="text-white">
                Date
              </label>

              <Input
                type="date"
                {...register("date")}
              />
            </div>

            {/* Description */}

            <div className="space-y-2 md:col-span-2">
              <label className="text-white">
                Description
              </label>

              <Input
                placeholder="Payment description"
                {...register("description")}
              />
            </div>

            {/* Submit */}

            <div className="md:col-span-2">
              <Button
                type="submit"
                className="w-full"
              >
                Save Payment
              </Button>
            </div>

          </form>
        </CardContent>
      </Card>

      {/* ================= TOTAL ================= */}

      <Card className='bg-[#325E6A]'>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-slate-400">
                Total Payments
              </p>

              <h2 className="text-2xl font-bold text-white">
                {totalPayments.toLocaleString()} AFN
              </h2>
            </div>

            <MdPayment className="text-4xl text-slate-400" />

          </div>
        </CardContent>
      </Card>

      {/* ================= PAYMENT HISTORY ================= */}

      <Card className='bg-[#325E6A]'>
        <CardHeader>
          <CardTitle className="text-white">
            Payment History
          </CardTitle>
        </CardHeader>

        <CardContent>

          <Table>

            <TableHeader>
              <TableRow>

                <TableHead>
                  Member
                </TableHead>

                <TableHead>
                  Amount
                </TableHead>

                <TableHead>
                  Method
                </TableHead>

                <TableHead>
                  Date
                </TableHead>

                <TableHead>
                  Description
                </TableHead>

                <TableHead>
                  Action
                </TableHead>

              </TableRow>
            </TableHeader>

            <TableBody>

              {payments.length === 0 ? (

                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center text-slate-400 py-8"
                  >
                    No payments found
                  </TableCell>
                </TableRow>

              ) : (

                payments.map((payment) => (

                  <TableRow key={payment.id}>

                    <TableCell>
                      {payment.member}
                    </TableCell>

                    <TableCell>
                      {Number(payment.amount).toLocaleString()} AFN
                    </TableCell>

                    <TableCell>
                      {payment.method}
                    </TableCell>

                    <TableCell>
                      {payment.date}
                    </TableCell>

                    <TableCell>
                      {payment.description || "-"}
                    </TableCell>

                    <TableCell>
 <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() =>
                          handleDelete(payment.id)
                        }
                      >
                        <MdDelete />
                      </Button>

                    </TableCell>

                  </TableRow>

                ))

              )}

            </TableBody>

          </Table>

        </CardContent>
      </Card>

    </div>
  );
}

export default Payment;