import { BaseService } from "../../shared/base.service";
import { News } from "../types/news";

class NewsService extends BaseService<News> {
  name = "News Service";
  entityName = "News";
}

export default NewsService;
