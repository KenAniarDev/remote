import { useState } from "react";
import Wrapper from "@/Wrapper";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const ReceiveModule = () => {
  const [formData, setFormData] = useState({
    senderName: "",
    senderPhone: "",
    referenceNumber: "",
  });
  const [claimedAmount, setClaimedAmount] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      formData.senderName &&
      formData.senderPhone &&
      formData.referenceNumber
    ) {
      // Simulate looking up the transfer amount
      const mockAmount = Math.floor(Math.random() * 50000) + 1000;
      setClaimedAmount(mockAmount.toString());
    }
  };

  const handleClaim = () => {
    if (claimedAmount) {
      console.log("Money Received:", {
        ...formData,
        amount: claimedAmount,
        claimedAt: new Date().toLocaleString(),
      });
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ senderName: "", senderPhone: "", referenceNumber: "" });
        setClaimedAmount(null);
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <Wrapper>
      <div className="max-w-md">
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-primary-400 mb-2">
            Receive Money
          </h2>

          {submitted ? (
            <div className="text-center py-8">
              <p className="text-lg font-semibold text-green-600 mb-2">
                ✓ Money claimed successfully!
              </p>
              <p className="text-sm text-gray-600 mb-2">
                Amount Received: ₱{claimedAmount}
              </p>
              <p className="text-sm text-gray-600">
                From: {formData.senderName}
              </p>
            </div>
          ) : claimedAmount ? (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-2">
                  Transfer Amount Available
                </p>
                <p className="text-3xl font-bold text-green-600">
                  ₱{parseFloat(claimedAmount).toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  From: {formData.senderName}
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-xs text-amber-800">
                  ⚠️ Verify personal details before claiming
                </p>
              </div>

              <div className="space-y-2">
                <Button
                  onClick={handleClaim}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  Claim Money
                </Button>
                <Button
                  onClick={() => {
                    setClaimedAmount(null);
                    setFormData({
                      senderName: "",
                      senderPhone: "",
                      referenceNumber: "",
                    });
                  }}
                  variant="outline"
                  className="w-full"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleLookup} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Sender's Name
                </label>
                <Input
                  type="text"
                  name="senderName"
                  placeholder="Name of person sending money"
                  value={formData.senderName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Your Phone Number
                </label>
                <Input
                  type="tel"
                  name="senderPhone"
                  placeholder="Your phone number (09XX-XXX-XXXX)"
                  value={formData.senderPhone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Reference Number
                </label>
                <Input
                  type="text"
                  name="referenceNumber"
                  placeholder="Transfer reference code"
                  value={formData.referenceNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <Button type="submit" className="w-full ">
                Check Transfer
              </Button>
            </form>
          )}
        </Card>
      </div>
    </Wrapper>
  );
};

export default ReceiveModule;
