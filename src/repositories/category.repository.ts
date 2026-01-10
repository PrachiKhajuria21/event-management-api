import { categoryModel } from "../schemas";

class CategoryRepository {
  public getAllCategories = async () => {
    try {
      const data = await categoryModel
        .find({}, { createdAt: 0, updatedAt: 0 })
        .sort({ name: 1 });
      return { data, error: null };
    } catch (error) {
      console.log("error in getAllCategories", error);
      return { data: null, error: error };
    }
  };
}

export default CategoryRepository;
