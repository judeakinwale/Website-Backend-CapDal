import { BaseService } from "../../shared/base.service";
import { Inquiry } from "../types/inquiry";

class InquiryService extends BaseService<Inquiry> {
  name = "Inquiry Service";
  entityName = "Inquiry";
}

export default InquiryService;
