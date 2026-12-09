import { BaseService } from "../../shared/base.service";
import { Certificate } from "../types/certificate";

class CertificateService extends BaseService<Certificate> {
  name = "Certificate Service";
  entityName = "Certificate";
}

export default CertificateService;
