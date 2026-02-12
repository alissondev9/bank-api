import { v4 as uuid } from "uuid";
import { Account } from "../models/Account";

class AccountService {
  private accounts: Account[] = [];

  createAccount(name: string): Account {
    const account: Account = {
      id: uuid(),
      name,
      balance: 0,
      transactions: []
    };

    this.accounts.push(account);
    return account;
  }

  getAccount(id: string): Account | undefined {
    return this.accounts.find(acc => acc.id === id);
  }

  deposit(id: string, amount: number): Account {
    const account = this.getAccount(id);
    if (!account) throw new Error("Conta não encontrada");

    account.balance += amount;
    account.transactions.push({
      type: "deposit",
      amount,
      date: new Date()
    });

    return account;
  }

  withdraw(id: string, amount: number): Account {
    const account = this.getAccount(id);
    if (!account) throw new Error("Conta não encontrada");

    if (account.balance < amount) {
      throw new Error("Saldo insuficiente");
    }

    account.balance -= amount;
    account.transactions.push({
      type: "withdraw",
      amount,
      date: new Date()
    });

    return account;
  }

  getStatement(id: string) {
    const account = this.getAccount(id);
    if (!account) throw new Error("Conta não encontrada");

    return account.transactions;
  }
}

export default new AccountService();
