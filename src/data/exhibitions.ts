// Editorial exhibitions, not artist-defined series.
export interface Exhibition {
  slug: string;
  number: string;
  titleRu: string;
  titleEn: string;
  introRu: string;
  introEn: string;
  coverId: string;
  layout: 'sequence' | 'diptychs';
  works: { id: string; noteRu: string; noteEn: string }[];
}
export const exhibitions: Exhibition[] = [
  {
    slug: 'lightness-of-presence', number: '01', titleRu: 'Лёгкость присутствия', titleEn: 'The Lightness of Presence',
    introRu: 'Линия едва намечает силуэт, цвет собирает пространство, фигура возникает среди свободных штрихов. Три произведения предлагают всмотреться в то, как образ обретает присутствие на бумаге.',
    introEn: 'A line barely traces a silhouette, colour brings space together, a figure emerges among free strokes. Three works invite us to consider how an image comes into presence on paper.',
    coverId: 'YP-005', layout: 'sequence',
    works: [
      { id: 'YP-005', noteRu: 'Синие линии образуют подвижное пространство, в котором взгляд может свободно выбирать свой путь.', noteEn: 'Blue lines create a shifting space through which the eye can freely find its own path.' },
      { id: 'YP-010', noteRu: 'Женский силуэт и небольшой букет: камерный образ, построенный на деликатности линий.', noteEn: 'A female silhouette and a small bouquet: an intimate image shaped by delicate lines.' },
      { id: 'YP-002', noteRu: 'Тёплый оранжевый тон объединяет цветочную композицию и задаёт её визуальный ритм.', noteEn: 'Warm orange tones unite the floral composition and establish its visual rhythm.' },
    ],
  },
  {
    slug: 'islands-of-blue', number: '02', titleRu: 'Острова синего', titleEn: 'Islands of Blue',
    introRu: 'Четыре небольших изображения словно острова среди светлого пространства бумаги. Синий цвет меняет плотность и глубину, а неровный край листа становится частью восприятия каждой работы. В этой экспозиции предлагаем сначала увидеть их вместе, а затем приблизиться к каждой по отдельности.',
    introEn: 'Four small images appear like islands within the pale expanse of paper. Blue shifts in density and depth, while the irregular edge of the sheet becomes part of the experience of each work. This exhibition invites us to see them together before approaching each one individually.',
    coverId: 'YP-014', layout: 'diptychs',
    works: [
      { id: 'YP-014', noteRu: 'Насыщенное синее поле вступает в диалог с широкими светлыми полями и небольшими цветовыми отметками.', noteEn: 'A saturated blue field enters into dialogue with broad pale margins and small colour marks.' },
      { id: 'YP-015', noteRu: 'Светлые участки внутри синего пятна меняют ощущение его глубины.', noteEn: 'Lighter areas within the blue patch alter its apparent depth.' },
      { id: 'YP-043', noteRu: 'В светлом участке синей композиции можно различить намёк на человеческий образ.', noteEn: 'A pale area within the blue composition suggests a human presence.' },
      { id: 'YP-044', noteRu: 'Цветовые пятна внутри прямоугольника и на полях заставляют взгляд переходить от изображения к самому листу.', noteEn: 'Colour marks within the rectangle and on the margins draw the eye from the image to the sheet itself.' },
    ],
  },
];
