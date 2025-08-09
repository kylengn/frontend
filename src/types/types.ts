export interface Trade {
  id: number;
  pair: string;
  price: number;
  amount: number;
}

export interface CreateTradeRequest {
  pair: string;
  price: number;
  amount: number;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}