import { BaseService } from "../../shared/base.service";
import { NewsTag } from "../types/news";

class NewsTagService extends BaseService<NewsTag> {
  name = "News Tag Service";
  entityName = "News Tag";
}

export default NewsTagService;
