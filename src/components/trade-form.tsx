'use client'
import React from "react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const tradeSchema = z.object({
  pair: z.string().min(1, 'Trading pair is required'),
  price: z.number().positive('Price must be positive'),
  amount: z.number().positive('Amount must be positive'),
});

type TradeFormData = z.infer<typeof tradeSchema>;

interface TradeFormProps {
  onSubmit: (data: TradeFormData) => Promise<void>;
  loading?: boolean;
}


const TradeForm = ({ onSubmit, loading }: TradeFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<TradeFormData>({
    resolver: zodResolver(tradeSchema),
  });

  const handleFormSubmit = async (data: TradeFormData) => {
    try {
      await onSubmit(data);
      reset();
      toast.success('Trade created succesfully!');
    } catch (error) {
      toast.error('Failed to create trade');
      throw error;
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create New Trade</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="pair">Trading Pair</Label>
            <Input
              id="pair"
              placeholder="BTC/USDT"
              {...register("pair")}
            />
            {errors.pair && (
              <p className="text-sm text-red-500">{errors.pair.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">Price</Label>
            <Input
              id="price"
              type="number"
              step="0.000001"
              placeholder="50000.00"
              {...register("price", { valueAsNumber: true })}
            />
            {errors.price && (
              <p className="text-sm text-red-500">{errors.price.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              step="0.000001"
              placeholder="0.001"
              {...register("amount", { valueAsNumber: true })}
            />
            {errors.amount && (
              <p className="text-sm text-red-500">{errors.amount.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Creating...' : 'Create Trade'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default TradeForm;
