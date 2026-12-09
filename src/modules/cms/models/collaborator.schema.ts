import mongoose from "mongoose";
import {
  actorSchemaSnippet,
  baseSchemaSnippet,
  schemaOptions,
} from "../../../utils/mongoose.utils";
import { Collaborator } from "../types/collaborator";

const collaboratorSchema = new mongoose.Schema<Collaborator>(
  {
    ...baseSchemaSnippet,
    image: { type: String, required: true },
    description: String,
    links: [
      {
        title: String,
        url: { type: String, required: true },
        description: String,
        order: Number,
      },
    ],
    blurb: String,
    isCore: { type: Boolean, default: false },
    ...actorSchemaSnippet,
  },
  schemaOptions,
);

collaboratorSchema.index({
  title: "text",
  description: "text",
});
collaboratorSchema.index({ isFeatured: 1, updatedAt: -1 });

export const MCollaborator = mongoose.model<Collaborator>(
  "Collaborator",
  collaboratorSchema,
);
