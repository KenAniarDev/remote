import { useState } from "react";
import Wrapper from "@/Wrapper";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const SendModule = () => {
  const [formData, setFormData] = useState({
    recipientName: "",
    recipientPhone: "",
    amount: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.recipientName && formData.recipientPhone && formData.amount) {
      console.log("Money Transfer Request:", formData);
      setSubmitted(true);
      setTimeout(() => {
        setFormData({
          recipientName: "",
          recipientPhone: "",
          amount: "",
          message: "",
        });
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <Wrapper>
      <div className="max-w-md">
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-primary-400 mb-2">
            Send Money
          </h2>

          {submitted ? (
            <div className="text-center py-8">
              <p className="text-lg font-semibold text-green-600 mb-2">
                ✓ Money transfer request sent successfully!
              </p>
              <p className="text-sm text-gray-600">
                Amount: ₱{formData.amount} to {formData.recipientName}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Recipient Name
                </label>
                <Input
                  type="text"
                  name="recipientName"
                  placeholder="Enter recipient's name"
                  value={formData.recipientName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Recipient Phone Number
                </label>
                <Input
                  type="tel"
                  name="recipientPhone"
                  placeholder="Enter phone number (09XX-XXX-XXXX)"
                  value={formData.recipientPhone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Amount (₱)
                </label>
                <Input
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleChange}
                  min="100"
                  step="100"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message (Optional)
                </label>
                <textarea
                  name="message"
                  placeholder="Add a message (Max 100 characters)"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={100}
                  className="w-full px-3 py-2 border border-input rounded-md text-sm"
                  rows={3}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.message.length}/100
                </p>
              </div>

              <Button type="submit" className="w-full ">
                Send Money
              </Button>
            </form>
          )}
        </Card>
      </div>
      <div className="max-w-md">
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-primary-400 mb-2">
            Send Money
          </h2>

          {submitted ? (
            <div className="text-center py-8">
              <p className="text-lg font-semibold text-green-600 mb-2">
                ✓ Money transfer request sent successfully!
              </p>
              <p className="text-sm text-gray-600">
                Amount: ₱{formData.amount} to {formData.recipientName}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Recipient Name
                </label>
                <Input
                  type="text"
                  name="recipientName"
                  placeholder="Enter recipient's name"
                  value={formData.recipientName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Recipient Phone Number
                </label>
                <Input
                  type="tel"
                  name="recipientPhone"
                  placeholder="Enter phone number (09XX-XXX-XXXX)"
                  value={formData.recipientPhone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Amount (₱)
                </label>
                <Input
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleChange}
                  min="100"
                  step="100"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message (Optional)
                </label>
                <textarea
                  name="message"
                  placeholder="Add a message (Max 100 characters)"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={100}
                  className="w-full px-3 py-2 border border-input rounded-md text-sm"
                  rows={3}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.message.length}/100
                </p>
              </div>

              <Button type="submit" className="w-full ">
                Send Money
              </Button>
            </form>
          )}
        </Card>
      </div>
      <div className="max-w-md">
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-primary-400 mb-2">
            Send Money
          </h2>

          {submitted ? (
            <div className="text-center py-8">
              <p className="text-lg font-semibold text-green-600 mb-2">
                ✓ Money transfer request sent successfully!
              </p>
              <p className="text-sm text-gray-600">
                Amount: ₱{formData.amount} to {formData.recipientName}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Recipient Name
                </label>
                <Input
                  type="text"
                  name="recipientName"
                  placeholder="Enter recipient's name"
                  value={formData.recipientName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Recipient Phone Number
                </label>
                <Input
                  type="tel"
                  name="recipientPhone"
                  placeholder="Enter phone number (09XX-XXX-XXXX)"
                  value={formData.recipientPhone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Amount (₱)
                </label>
                <Input
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleChange}
                  min="100"
                  step="100"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message (Optional)
                </label>
                <textarea
                  name="message"
                  placeholder="Add a message (Max 100 characters)"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={100}
                  className="w-full px-3 py-2 border border-input rounded-md text-sm"
                  rows={3}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.message.length}/100
                </p>
              </div>

              <Button type="submit" className="w-full ">
                Send Money
              </Button>
            </form>
          )}
        </Card>
      </div>
      <div className="max-w-md">
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-primary-400 mb-2">
            Send Money
          </h2>

          {submitted ? (
            <div className="text-center py-8">
              <p className="text-lg font-semibold text-green-600 mb-2">
                ✓ Money transfer request sent successfully!
              </p>
              <p className="text-sm text-gray-600">
                Amount: ₱{formData.amount} to {formData.recipientName}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Recipient Name
                </label>
                <Input
                  type="text"
                  name="recipientName"
                  placeholder="Enter recipient's name"
                  value={formData.recipientName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Recipient Phone Number
                </label>
                <Input
                  type="tel"
                  name="recipientPhone"
                  placeholder="Enter phone number (09XX-XXX-XXXX)"
                  value={formData.recipientPhone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Amount (₱)
                </label>
                <Input
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleChange}
                  min="100"
                  step="100"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message (Optional)
                </label>
                <textarea
                  name="message"
                  placeholder="Add a message (Max 100 characters)"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={100}
                  className="w-full px-3 py-2 border border-input rounded-md text-sm"
                  rows={3}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.message.length}/100
                </p>
              </div>

              <Button type="submit" className="w-full ">
                Send Money
              </Button>
            </form>
          )}
        </Card>
      </div>
    </Wrapper>
  );
};

export default SendModule;
