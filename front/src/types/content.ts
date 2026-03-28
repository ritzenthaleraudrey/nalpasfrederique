export interface BaseContent {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
}

export interface GalerieItem extends BaseContent {
  imageUrl: string;
}

export interface VideoItem extends BaseContent {
  videoUrl: string;
}

export interface PresseItem extends BaseContent {
  source: string;
  link: string;
}

export interface TvRadioItem extends BaseContent {
  media: string;
  date: string;
}

export interface AgendaItem extends BaseContent {
  date: string;
  location: string;
}