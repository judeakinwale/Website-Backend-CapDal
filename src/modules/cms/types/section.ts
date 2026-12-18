import {
  DefaultBulletPoint,
  DefaultItem,
  DefaultSimpleLink,
} from "../../../types/default";

export enum SiteSections {
  HEADER = "Header",
  HEADER_CONTACT = "Header_Contact",
  FOOTER = "Footer",
  FOOTER_NEWSLETTER = "Footer_Newsletter",
  WHO_WE_ARE = "Who_We_Are",
  HOME_SERVICES = "Home_Services",
  HOME_LANDMARKS = "Home_Landmarks",
  HOME_INSIGHTS = "Home_Insights",
  HOME_CTA = "Home_Cta",
  HOME_HERO = "Home_Hero",
  ABOUT_FOUNDERS = "About_Founders",
  ABOUT_TIMELINE = "About_Timeline",
  ABOUT_DIRECTORS = "About_Directors",
  ABOUT_CERTIFICATES = "About_Certificates",
  ABOUT_HERO = "About_Hero",
  SERVICES_CTA = "Services_Cta",
  SERVICES_SERVICES = "Services",
  SERVICES_HERO = "Services_Hero",
  COLLABORATORS_CTA = "Collaborators_Cta",
  COLLABORATORS_COLLABORATORS = "Collaborators",
  COLLABORATORS_HERO = "Collaborators_Hero",
  PROJECTS_PROJECTS = "Projects_Projects",
  PROJECTS_HERO = "Projects_Hero",
  CONTACT_FORM = "Contact_Form",
  CONTACT_HEADQUARTERS = "Contact_Headquarters",
  CONTACT_HERO = "Contact_Hero",
  CAREER_CULTURE = "Career_Culture",
  CAREER_CULTURE_QUOTE = "Career_Culture_Quote",
  CAREER_ROLES = "Career_Roles",
  CAREER_CTA = "Career_Cta",
  CAREER_HERO = "Career_Hero",
  NEWS_NEWS = "News_News",
  NEWS_MEDIA = "News_Media",
  NEWS_NEWSLETTER = "News_Newsletter",
  NEWS_HERO = "News_Hero",
}

export interface SectionImage extends DefaultSimpleLink {}

export interface SectionLink extends DefaultSimpleLink {
  title: string;
}

export interface SectionBulletPoint extends DefaultBulletPoint {}

export interface Section extends DefaultItem {
  title: string;
  section: SiteSections;
  subTitle?: string;
  content?: string;
  blurb?: string;
  // image?: string;
  // altImage?: string;
  // imageDescription?: string;
  // altImageDescription?: string;
  images?: SectionImage[];
  // link?: string;
  // linkText?: string;
  links?: SectionLink[];
  bulletPoints?: SectionBulletPoint[]; // for services and our founder sections
}
