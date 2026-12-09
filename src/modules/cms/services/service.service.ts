import { BaseService } from "../../shared/base.service";
import { Service } from "../types/service";

class ServiceService extends BaseService<Service> {
  name = "Service Service";
  entityName = "Service";
}

export default ServiceService;
