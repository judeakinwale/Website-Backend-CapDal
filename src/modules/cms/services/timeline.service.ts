import { BaseService } from "../../shared/base.service";
import { Timeline } from "../types/timeline";

class TimelineService extends BaseService<Timeline> {
  name = "Timeline Service";
  entityName = "Timeline";
}

export default TimelineService;
