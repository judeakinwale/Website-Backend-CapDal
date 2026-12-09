import { BaseService } from "../../shared/base.service";
import { Section } from "../types/section";

class SectionService extends BaseService<Section> {
  name = "Section Service";
  entityName = "Section";
}

export default SectionService;
