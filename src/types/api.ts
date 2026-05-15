export interface GroqResponse {
  output: string;
  summary?: string;
  corrected?: string;
  explanation?: string;
}

export interface ImageResult {
  url: string;
}
