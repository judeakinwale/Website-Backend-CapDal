import {
  DefaultBulletPoint,
  DefaultItem,
  DefaultSimpleLink,
} from "../../../types/default";

export interface CollaboratorImage extends DefaultSimpleLink {}

export interface CollaboratorLink extends DefaultSimpleLink {
  title: string;
}

export interface CollaboratorBulletPoint extends DefaultBulletPoint {}

export interface Collaborator extends DefaultItem {
  title: string;
  // subTitle?: string;
  image?: string;
  // images: CollaboratorImage[];
  description?: string; // short content (required if isCore)
  // content: string;
  links?: CollaboratorLink[];
  blurb?: string; // random text displayed somewhere
  isCore?: boolean; // (displayed on the homepage)
  // bulletPoints?: CollaboratorBulletPoint[];
}
