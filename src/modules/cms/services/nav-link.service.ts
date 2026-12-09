import { BaseService } from "../../shared/base.service";
import { NavLink } from "../types/links";

class NavLinkService extends BaseService<NavLink> {
  name = "Nav Link Service";
  entityName = "Nav Link";
}

export default NavLinkService;
