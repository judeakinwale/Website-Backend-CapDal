import { BaseService } from "../../shared/base.service";
import { Stat } from "../types/stat";

class StatService extends BaseService<Stat> {
  name = "Stat Service";
  entityName = "Stat";
}

export default StatService;
