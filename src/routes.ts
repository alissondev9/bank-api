import { Router } from "express";
import accountController from "./controllers/AccountController";

const routes = Router();

routes.post("/account", accountController.create);
routes.post("/account/:id/deposit", accountController.deposit);
routes.post("/account/:id/withdraw", accountController.withdraw);
routes.get("/account/:id/statement", accountController.statement);

export default routes;
