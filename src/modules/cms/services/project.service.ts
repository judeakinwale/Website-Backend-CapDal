import { BaseService } from "../../shared/base.service";
import { Project } from "../types/project";

class ProjectService extends BaseService<Project> {
  name = "Project Service";
  entityName = "Project";
}

export default ProjectService;
