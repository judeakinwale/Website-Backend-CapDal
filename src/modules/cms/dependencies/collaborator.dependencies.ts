import { PopulateOptions } from "../../shared/model.repository";
import { MCollaborator } from "../models/collaborator.schema";
import CollaboratorController from "../controllers/collaborator.controllers";
import CollaboratorRepository from "../repositories/collaborator.repository";
import CollaboratorService from "../services/collaborator.service";

const populate: PopulateOptions[] = [
  { path: "createdBy", populate: { path: "name email" } },
];

export const collaboratorRepo = new CollaboratorRepository(
  MCollaborator,
  undefined,
  populate,
);
export const collaboratorService = new CollaboratorService(collaboratorRepo);
export const collaboratorController = new CollaboratorController(
  collaboratorService,
);
