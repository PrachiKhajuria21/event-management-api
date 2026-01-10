import { Routes } from "./interface/route.interface";
import express from "express";
import { dbConnectionMiddleware } from "./middleware/dbConnection.middleware";
import cors from "cors";
import path from "path";

class App {
  public app: express.Application;
  public env: string;
  public port: string | number;

  constructor(routes: Routes[]) {
    this.app = express();
    this.env = "development";
    this.port = 3000;
    this.initializeMiddlewares();
    this.initializeRoutes(routes);
  }

  public listen = async () => {
    this.app.listen(this.port, () => {
      console.log("================");
      console.log(`=====ENV:::::${this.env}=====`);
      console.log(`🚀 App listening on the port ${this.port}`);
      console.log(`=================================`);
    });
  };

  private initializeMiddlewares() {
    this.app.use(cors());
    this.app.use(express.json({ limit: "50mb" }));
    this.app.use(dbConnectionMiddleware); // runs before every route
  }

  private initializeRoutes(routes: Routes[]) {
    this.app.get("/health", (req, res) => {
      res
        .status(200)
        .json({ status: "ok", timestamp: new Date().toISOString() });
    });

    routes.forEach((route) => {
      this.app.use("/", route.router);
    });
  }
}

export default App