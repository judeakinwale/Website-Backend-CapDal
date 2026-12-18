import { BaseService } from "../../shared/base.service";
import { FooterLink } from "../types/links";

class FooterLinkService extends BaseService<FooterLink> {
  name = "Footer Link Service";
  entityName = "Footer Link";
}

export default FooterLinkService;
