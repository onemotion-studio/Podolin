/**
 * Collection inventory.
 *
 * Keep uncertain catalogue fields unset until they can be verified against
 * the originals or directly with the artist. Never infer title, year,
 * technique, dimensions, or edition from filenames or photos.
 */
export interface Artwork {
  id: string;
  image: string;
  titleRu?: string;
  titleEn?: string;
  year?: number;
  techniqueRu?: string;
  techniqueEn?: string;
  heightCm?: number;
  widthCm?: number;
  edition?: string;
  notesRu?: string;
  notesEn?: string;
}

// YP-008 is not present in the repository as of the initial audit.
// Keep its inventory number reserved so subsequent IDs never change.
const unavailableNumbers = new Set([8]);

export const artworks: Artwork[] = Array.from({ length: 51 }, (_, index) => {
  const num = String(index + 1).padStart(3, '0');
  return {
    id: `YP-${num}`,
    image: `/art/yp-${num}.jpg`,
  };
}).filter((art) => !unavailableNumbers.has(Number(art.id.slice(3))));

// A deliberately short selection, rather than a 50-slide home carousel.
const featuredIds = ['YP-001', 'YP-002', 'YP-005', 'YP-006', 'YP-007'];
export const featuredArtworks = featuredIds
  .map((id) => artworks.find((art) => art.id === id))
  .filter((art): art is Artwork => art !== undefined);
