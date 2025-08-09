'use client';

import TradeForm from "@/components/trade-form";
import TradeList from "@/components/trade-list";
import { useTrades } from "@/hooks/use-trades";
import { CreateTradeRequest } from "@/types/types";

export default function Home() {
  const { trades, loading, error, createTrade } = useTrades();

  const handleCreateTrade = async (tradeData: CreateTradeRequest) => {
    await createTrade(tradeData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">DEX Trading Platform</h1>
          <p className="text-gray-600">
            Create and view your trading transactions
          </p>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <TradeForm onSubmit={handleCreateTrade} loading={loading} />
          </div>
          <div>
            <TradeList trades={trades} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}
