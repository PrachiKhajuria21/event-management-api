import { CategoryInterface } from "../interface/category.interface";
import { getPool } from "../config/db.config";

class CategoryRepository {
  public getAllCategories = async () => {
    try {
      const pool = getPool();
      
      const result = await pool.query(
        `SELECT id, name, created_at, updated_at 
         FROM categories 
         ORDER BY name ASC`
      );

      return { data: result.rows, error: null };
    } catch (error) {
      console.log("error in getAllCategories", error);
      return { data: null, error: error };
    }
  };

  public getCategoryById = async (categoryId: string) => {
    try {
      const pool = getPool();
      
      const result = await pool.query(
        `SELECT id, name, created_at, updated_at 
         FROM categories 
         WHERE id = $1`,
        [categoryId]
      );

      return { data: result.rows[0] || null, error: null };
    } catch (error) {
      console.log("error in getCategoryById", error);
      return { data: null, error: error };
    }
  };

  public createCategory = async (categoryData: CategoryInterface) => {
    try {
      const pool = getPool();
      
      const result = await pool.query(
        `INSERT INTO categories (name) 
         VALUES ($1) 
         RETURNING id, name, created_at, updated_at`,
        [categoryData.name]
      );

      return { data: result.rows[0], error: null };
    } catch (error) {
      console.log("error in createCategory", error);
      return { data: null, error: error };
    }
  };

  public updateCategory = async (categoryId: string, categoryData: Partial<CategoryInterface>) => {
    try {
      const pool = getPool();
      
      const result = await pool.query(
        `UPDATE categories 
         SET name = $1 
         WHERE id = $2 
         RETURNING id, name, created_at, updated_at`,
        [categoryData.name, categoryId]
      );

      return { data: result.rows[0], error: null };
    } catch (error) {
      console.log("error in updateCategoryy", error);
      return { data: null, error: error };
    }
  };

  public deleteCategory = async (categoryId: string) => {
    try {
      const pool = getPool();
      
      const result = await pool.query(
        `DELETE FROM categories 
         WHERE id = $1 
         RETURNING id`,
        [categoryId]
      );

      return { data: result.rows[0], error: null };
    } catch (error) {
      console.log("error in deleteCategory", error);
      return { data: null, error: error };
    }
  };
}

export default CategoryRepository;
