import { Request, Response } from "express";
import accountService from "../services/AccountService";

class AccountController {
  create(req: Request, res: Response) {
    const { name } = req.body;

    try {
      const account = accountService.createAccount(name);
      return res.status(201).json(account);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  }

  deposit(req: Request, res: Response) {
    const { id } = req.params;
    const { amount } = req.body;

    try {
      const account = accountService.deposit(id, amount);
      return res.json(account);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  }

  withdraw(req: Request, res: Response) {
    const { id } = req.params;
    const { amount } = req.body;

    try {
      const account = accountService.withdraw(id, amount);
      return res.json(account);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  }

  statement(req: Request, res: Response) {
    const { id } = req.params;

    try {
      const statement = accountService.getStatement(id);
      return res.json(statement);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  }
}

export default new AccountController();
