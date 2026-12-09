import { DefaultItem, DefaultSimpleLink } from "../../../types/default";

export interface ProjectCategory extends DefaultItem {}

export interface ProjectImage extends DefaultSimpleLink {}

export interface Project extends DefaultItem {
  title: string;
  // image: string;
  images?: ProjectImage[];
  description?: string;
  category?: string; // ProjectCategory.title
  blurb?: string;
  location?: string;
  isFeatured?: boolean;
  completedAt?: string | Date;
}
