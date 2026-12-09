import { BaseService } from "../../shared/base.service";
import { SocialLink } from "../types/links";

class SocialLinkService extends BaseService<SocialLink> {
  name = "Social Link Service";
  entityName = "Social Link";
}

export default SocialLinkService;
