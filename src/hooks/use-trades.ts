import { useState, useEffect } from "react";
import { Trade, CreateTradeRequest } from "@/types/types";
import { apiClient } from "@/lib/api";

export function useTrades() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTrades = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getTrades();
      setTrades(data);
      setError(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to fetch trades');
    } finally {
      setLoading(false);
    }
  };

  const createTrade = async (tradeData: CreateTradeRequest) => {
    try {
      const newTrade = await apiClient.createTrade(tradeData)
      setTrades(prev => [newTrade, ...prev]);
      return newTrade;
    } catch (error) {
      setError(error instanceof Error ? error.message: 'Faield to create trade');
      throw error;
    }
  };
  
  useEffect(() => {
    fetchTrades();
  }, []);
  
  return {
    trades,
    loading,
    error,
    fetchTrades,
    createTrade,
  };
};
