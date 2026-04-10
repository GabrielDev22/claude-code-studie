export interface AnimeImage {
  image_url: string;
  small_image_url: string;
  large_image_url: string;
}

export interface AnimeImages {
  jpg: AnimeImage;
  webp: AnimeImage;
}

export interface AnimeGenre {
  mal_id: number;
  type: string;
  name: string;
  url: string;
}

export interface Anime {
  mal_id: number;
  title: string;
  title_english: string | null;
  images: AnimeImages;
  synopsis: string | null;
  score: number | null;
  type: string | null;
  episodes: number | null;
  status: string;
  genres: AnimeGenre[];
  year: number | null;
}

export interface PaginationItems {
  count: number;
  total: number;
  per_page: number;
}

export interface Pagination {
  last_visible_page: number;
  has_next_page: boolean;
  current_page: number;
  items: PaginationItems;
}

export interface AnimeListResponse {
  data: Anime[];
  pagination: Pagination;
}
