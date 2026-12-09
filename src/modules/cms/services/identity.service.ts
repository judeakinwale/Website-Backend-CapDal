import { BaseService } from "../../shared/base.service";
import { Identity } from "../types/identity";

class IdentityService extends BaseService<Identity> {
  name = "Identity Service";
  entityName = "Identity";
}

export default IdentityService;
