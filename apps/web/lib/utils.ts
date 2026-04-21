export function getEmbedUrl(url: string): string {
  const ytMatch = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?]+)/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  const vimMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimMatch) return `https://player.vimeo.com/video/${vimMatch[1]}`;
  return url;
}
