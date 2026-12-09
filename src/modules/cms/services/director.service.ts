import { BaseService } from "../../shared/base.service";
import { Director } from "../types/director";

class DirectorService extends BaseService<Director> {
  name = "Director Service";
  entityName = "Director";
}

export default DirectorService;
