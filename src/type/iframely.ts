interface Meta {
  description: string;
  title: string;
  medium: string;
  "theme-color": string;
  canonical: string;
  site: string;
}

interface Media {
  width: number;
  height: number;
}

interface ThumbnailItem {
  href: string;
  type: string;
  rel: string[];
  content_length: number;
  media: Media;
}

interface IconItem {
  href: string;
  rel: string[];
  type: string;
}

interface Links {
  thumbnail: ThumbnailItem[];
  icon: IconItem[];
}

export interface IWebsiteInfo {
  url: string;
  meta: Meta;
  links: Links;
  rel: string[];
  html: string;
}
