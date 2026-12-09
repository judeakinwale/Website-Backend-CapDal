import { BaseService } from "../../shared/base.service";
import { NewsCategory } from "../types/news";

class NewsCategoryService extends BaseService<NewsCategory> {
  name = "News Category Service";
  entityName = "News Category";
}

export default NewsCategoryService;
