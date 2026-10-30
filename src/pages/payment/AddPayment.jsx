import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

function AddPayment() {
  return (
    <div className="min-h-screen  p-6 text-white">
      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle>
            Add Payment
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          <div>
            <label className="mb-2 block text-sm">
              Amount
            </label>
            <Input
              type="number"
              placeholder="Enter amount"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">
              Date
            </label>
            <Input
              type="date"
            />
          </div>

          <Button className="w-full">
            Save Payment
          </Button>

        </CardContent>
      </Card>
    </div>
  )
}

export default AddPayment