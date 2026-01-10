import { Request, Response } from "express";
import CategoryRepository from "../repositories/category.repository";

class CategoryController {
  private categoryRepo = new CategoryRepository();

  public getAllCategoriesFromDb = async (req: Request, res: Response) => {
    try {
      const { data: categories, error } = await this.categoryRepo.getAllCategories();
      if (error) {
        throw error;
      }
      return res.status(200).json({
        success: true,
        data: categories,
        message: "Categories fetched successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error while fetching categories from database",
        error: error instanceof Error ? error.message : error,
      });
    }
  };
}

export default CategoryController;
