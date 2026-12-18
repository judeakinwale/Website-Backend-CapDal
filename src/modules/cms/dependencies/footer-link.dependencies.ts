import { PopulateOptions } from "../../shared/model.repository";
import { MFooterLink } from "../models/footer-link.schema";
import FooterLinkController from "../controllers/footer-link.controllers";
import FooterLinkRepository from "../repositories/footer-link.repository";
import FooterLinkService from "../services/footer-link.service";

const populate: PopulateOptions[] = [
  { path: "createdBy", populate: { path: "name email" } },
];

export const footerLinkRepo = new FooterLinkRepository(
  MFooterLink,
  undefined,
  populate,
);
export const footerLinkService = new FooterLinkService(footerLinkRepo);
export const footerLinkController = new FooterLinkController(footerLinkService);
