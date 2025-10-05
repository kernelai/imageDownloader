export interface ImageSource {
  url: string;
  width?: number;
  format: 'webp' | 'png' | 'jpeg' | 'jpg' | 'unknown';
}

export interface ImageElement {
  id: string;
  sources: ImageSource[];
  baseName: string;
  element: 'picture' | 'img';
  customName?: string;
  elementIndex?: number;
}

export interface ExtractedImages {
  images: ImageElement[];
  totalCount: number;
}

export interface DownloadRequest {
  imageIds: string[];
  selectedSources: { [imageId: string]: string[] }; // imageId -> urls
}
