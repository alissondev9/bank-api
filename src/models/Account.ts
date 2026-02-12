export interface Transaction {
  type: "deposit" | "withdraw";
  amount: number;
  date: Date;
}

export interface Account {
  id: string;
  name: string;
  balance: number;
  transactions: Transaction[];
}
