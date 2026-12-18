import { DefaultItem } from "../../../types/default";

export enum StatSection {
  HOME = "Home",
  PROJECTS = "Projects",
  CAREERS = "Careers",
  GENERAL = "General",
}

export interface Stat extends DefaultItem {
  title: string;
  value: string;
  section?: StatSection;
}
