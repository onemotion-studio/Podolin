/**
 * Catalogue records for the family collection of Yuri Podolin's works.
 * Descriptive titles below are editorial suggestions, NEVER titles by the artist.
 * A blank field means not yet established. Do not extrapolate dates, dimensions,
 * edition numbers, or printmaking techniques from image filenames.
 */
export interface Artwork {
  id: string;
  image: string;
  proposedTitleRu?: string;
  proposedTitleEn?: string;
  visualNoteRu?: string;
  visualNoteEn?: string;
  techniqueHypothesisRu?: string;
  techniqueHypothesisEn?: string;
  year?: number;
  mediumRu?: string; // verified only
  mediumEn?: string; // verified only
  paperHeightCm?: number;
  paperWidthCm?: number;
  edition?: string; // transcribed from the original, not estimated
  authorPassepartout?: boolean; // confirmed by owner
}

type WorkingRecord = Omit<Artwork, 'id' | 'image'>;

/**
 * Suggestions based on an initial photographic review. Can all be changed
 * after speaking with Yuri Podolin. No titles are attributed to the artist.
 */
const workingRecords: Record<string, WorkingRecord> = {
  'YP-001': {
    proposedTitleRu: 'У зеркала',
    proposedTitleEn: 'By the Mirror',
    visualNoteRu: 'Две женские фигуры и стул в камерной композиции.',
    visualNoteEn: 'Two female figures and a chair in an intimate composition.',
    techniqueHypothesisRu: 'Возможно печатная графика; требуется проверка оригинала и обозначений на полях.',
    techniqueHypothesisEn: 'Possibly a print; verification of the original and margin inscriptions is needed.',
  },
  'YP-002': {
    proposedTitleRu: 'Оранжевые цветы',
    proposedTitleEn: 'Orange Flowers',
    visualNoteRu: 'Цветочная композиция с преобладанием тёплого оранжевого тона.',
    visualNoteEn: 'Floral composition dominated by warm orange tones.',
    techniqueHypothesisRu: 'Возможно цветная печатная графика; способ печати не подтверждён.',
    techniqueHypothesisEn: 'Possibly a colour print; exact process is unverified.',
  },
  'YP-003': {
    proposedTitleRu: 'Женская фигура',
    proposedTitleEn: 'Female Figure',
    visualNoteRu: 'Лёгкие линии и свободные графические штрихи.',
    visualNoteEn: 'Light lines and freely placed graphic strokes.',
  },
  'YP-004': {
    proposedTitleRu: 'Сидящая фигура',
    proposedTitleEn: 'Seated Figure',
    visualNoteRu: 'Женская фигура в сжатой позе, выразительная штриховка.',
    visualNoteEn: 'A female figure in a compact pose, with expressive hatching.',
    techniqueHypothesisRu: 'Напоминает работу сангиной; рисунок это или оттиск — пока неизвестно.',
    techniqueHypothesisEn: 'Resembles sanguine drawing; whether it is an original drawing or print remains unknown.',
  },
  'YP-005': {
    proposedTitleRu: 'Фигуры в синем',
    proposedTitleEn: 'Figures in Blue',
    visualNoteRu: 'Свободная композиция из линий холодного синего цвета.',
    visualNoteEn: 'Freely composed lines in cool blue tones.',
  },
  'YP-006': {
    proposedTitleRu: 'Пять фигур',
    proposedTitleEn: 'Five Figures',
    visualNoteRu: 'Многофигурная композиция в тёплом тоне.',
    visualNoteEn: 'A multi-figure composition in warm tones.',
  },
  'YP-007': {
    proposedTitleRu: 'Фигуры и стул',
    proposedTitleEn: 'Figures and a Chair',
    visualNoteRu: 'Вертикальная композиция с центральным изображением стула.',
    visualNoteEn: 'Vertical composition with a chair as its central motif.',
  },
  'YP-009': {
    proposedTitleRu: 'Силуэт в движении',
    proposedTitleEn: 'Figure in Motion',
    visualNoteRu: 'Небольшой фигуративный образ, выполненный тёплым тоном.',
    visualNoteEn: 'A small figurative motif in warm tones.',
  },
  'YP-010': {
    proposedTitleRu: 'Девушка с цветами',
    proposedTitleEn: 'Girl with Flowers',
    visualNoteRu: 'Нежный женский силуэт и небольшой букет.',
    visualNoteEn: 'A delicate female silhouette and a small bouquet.',
    techniqueHypothesisRu: 'Похоже на рисунок сангиной; подтверждение по оригиналу необходимо.',
    techniqueHypothesisEn: 'Looks similar to a sanguine drawing; confirmation from the original is needed.',
  },
  'YP-020': {
    proposedTitleRu: 'Две фигуры',
    proposedTitleEn: 'Two Figures',
    authorPassepartout: true,
  },
  'YP-030': {
    proposedTitleRu: 'Крылатая фигура',
    proposedTitleEn: 'Winged Figure',
    authorPassepartout: true,
  },
  'YP-040': {
    proposedTitleRu: 'Ангел с букетом',
    proposedTitleEn: 'Angel with a Bouquet',
    authorPassepartout: true,
  },
  'YP-050': {
    proposedTitleRu: 'Почти невесомая',
    proposedTitleEn: 'Almost Weightless',
    authorPassepartout: true,
  },
  'YP-051': {
    proposedTitleRu: 'Тихий жест',
    proposedTitleEn: 'Quiet Gesture',
    authorPassepartout: true,
  },
};

// YP-008 is intentionally EXCLUDED from the catalogue at the owner's request.
// Do not fill the gap or renumber the remaining artworks.
export const artworks: Artwork[] = Array.from({ length: 51 }, (_, index) => {
  const num = String(index + 1).padStart(3, '0');
  const id = `YP-${num}`;
  return { id, image: `/art/yp-${num}.jpg`, ...workingRecords[id] };
}).filter((art) => art.id !== 'YP-008');

const featuredIds = ['YP-001', 'YP-002', 'YP-005', 'YP-006', 'YP-007'];
export const featuredArtworks = featuredIds
  .map((id) => artworks.find((art) => art.id === id))
  .filter((art): art is Artwork => art !== undefined);

export const displayTitle = (art: Artwork, lang: 'ru' | 'en' = 'ru') =>
  lang === 'ru'
    ? art.proposedTitleRu ?? `Произведение ${art.id}`
    : art.proposedTitleEn ?? `Artwork ${art.id}`;
