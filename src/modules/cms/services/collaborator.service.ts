import { BaseService } from "../../shared/base.service";
import { Collaborator } from "../types/collaborator";

class CollaboratorService extends BaseService<Collaborator> {
  name = "Collaborator Service";
  entityName = "Collaborator";
}

export default CollaboratorService;
