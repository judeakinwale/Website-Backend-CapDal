import { DefaultItem } from "../../../types/default";

export enum ContactInfoType {
  ADDRESS = "Address",
  PHONE = "Phone",
  EMAIL = "Email",
  MEDIA_PHONE = "Media_Phone",
  MEDIA_EMAIL = "Media_Email",
  CAREER_EMAIL = "Career_Email",
}

export interface ContactInfo extends DefaultItem {
  title: string;
  // value?: string;
  type: ContactInfoType;
}
