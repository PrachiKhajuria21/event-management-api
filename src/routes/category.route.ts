import express, { Router } from "express";
import CategoryController from "../controller/category.controller";

class CategoryRoute {
  public router: Router = express.Router();
  public path = "/category";

  public categoryController = new CategoryController();
  
  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(
      `${this.path}/all`,
      this.categoryController.getAllCategoriesFromDb
    );
  }
}

export default CategoryRoute;
