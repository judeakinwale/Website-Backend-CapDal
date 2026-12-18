import mongoose from "mongoose";
import {
  actorSchemaSnippet,
  baseSchemaSnippet,
  schemaOptions,
} from "../../../utils/mongoose.utils";
import { FooterLink, FooterLinkContentDisplay } from "../types/links";

const footerLinkSchema = new mongoose.Schema<FooterLink>(
  {
    ...baseSchemaSnippet,
    href: String,
    description: String,
    subLinks: [mongoose.Schema.Types.Mixed],
    contentDisplay: {
      type: String,
      enum: Object.values(FooterLinkContentDisplay),
    },
    ...actorSchemaSnippet,
  },
  schemaOptions,
);

footerLinkSchema.index({ title: "text", description: "text" });
footerLinkSchema.index({ order: 1, updatedAt: -1 });

export const MFooterLink = mongoose.model<FooterLink>(
  "FooterLink",
  footerLinkSchema,
);
