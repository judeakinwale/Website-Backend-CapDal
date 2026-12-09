import { BaseService } from "../../shared/base.service";
import { ContactInfo } from "../types/contact";

class ContactInfoService extends BaseService<ContactInfo> {
  name = "Contact Info Service";
  entityName = "Contact Info";
}

export default ContactInfoService;
