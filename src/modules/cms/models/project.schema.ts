import mongoose from "mongoose";
import {
  actorSchemaSnippet,
  baseSchemaSnippet,
  schemaOptions,
} from "../../../utils/mongoose.utils";
import { Project } from "../types/project";

const projectSchema = new mongoose.Schema<Project>(
  {
    ...baseSchemaSnippet,
    images: [
      {
        title: String,
        url: { type: String, required: true },
        description: String,
        order: Number,
      },
    ],
    description: String,
    category: String,
    blurb: String,
    location: String,
    isFeatured: { type: Boolean, default: false },
    completedAt: Date,
    ...actorSchemaSnippet,
  },
  schemaOptions,
);

projectSchema.index({
  title: "text",
  description: "text",
  category: "text",
  location: "text",
});
projectSchema.index({ isFeatured: 1, updatedAt: -1 });

export const MProject = mongoose.model<Project>("Project", projectSchema);
