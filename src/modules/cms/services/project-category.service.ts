import { BaseService } from "../../shared/base.service";
import { ProjectCategory } from "../types/project";

class ProjectCategoryService extends BaseService<ProjectCategory> {
  name = "Project Category Service";
  entityName = "Project Category";
}

export default ProjectCategoryService;
