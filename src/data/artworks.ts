/**
 * Catalogue records for the family collection of Yuri Podolin's works.
 * Descriptive titles below are editorial suggestions, NEVER titles by the artist.
 * A blank field means not yet established. Do not extrapolate dates, dimensions,
 * edition numbers, or printmaking techniques from image filenames.
 */
export interface Artwork {
  id: string;
  image: string;
  motifs?: ('figure' | 'space' | 'nature' | 'colour-line' | 'fantasy')[]; // provisional editorial tags, not artist's series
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
  // YP-001–005: expanded visual notes based on catalogue overview; details and inscriptions await full-size photo review.
  'YP-001': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Фигуры и стул образуют компактную группу в левой части композиции. Светлые участки силуэтов выделяются на тёплом коричневом фоне, оставляя справа пространство для свободного движения графических линий.',
    visualNoteEn: 'Figures and a chair form a compact group on the left of the composition. Light areas of the silhouettes stand out against a warm brown ground, leaving room on the right for the free movement of graphic lines.',
    techniqueHypothesisRu: 'Возможно печатная графика; требуется проверка оригинала и обозначений на полях.',
    techniqueHypothesisEn: 'Possibly a print; verification of the original and margin inscriptions is needed.',
  },
  'YP-002': {
    motifs: ['nature', 'colour-line'],
    visualNoteRu: 'Крупные оранжевые цветы заполняют почти всю поверхность листа. Повторение округлых форм и контраст тёплых лепестков с прохладным зеленоватым фоном создают живой ритм.',
    visualNoteEn: 'Large orange flowers fill almost the entire sheet. Repeated rounded shapes and the contrast between warm petals and the cooler greenish ground create a lively rhythm.',
    techniqueHypothesisRu: 'Возможно цветная печатная графика; способ печати не подтверждён.',
    techniqueHypothesisEn: 'Possibly a colour print; exact process is unverified.',
  },
  'YP-003': {
    motifs: ['colour-line', 'space'],
    visualNoteRu: 'Едва различимые линии и небольшие тёплые пятна возникают на светлом листе. Свободные участки бумаги становятся важной частью композиции.',
    visualNoteEn: 'Faint lines and small warm-toned marks emerge on a light sheet. Open areas of paper become an important part of the composition.',
  },
  'YP-004': {
    motifs: ['figure'],
    visualNoteRu: 'Согнутая фигура выделяется светлым силуэтом на фоне плотной охристой штриховки. Контраст между свободными контурами тела и насыщенным фоном подчёркивает пластику позы.',
    visualNoteEn: 'A bent figure stands out as a light silhouette against dense ochre hatching. The contrast between the free contours of the body and the richly worked ground emphasises the pose.',
    techniqueHypothesisRu: 'Напоминает работу сангиной; рисунок это или оттиск — пока неизвестно.',
    techniqueHypothesisEn: 'Resembles sanguine drawing; whether it is an original drawing or print remains unknown.',
  },
  'YP-005': {
    motifs: ['colour-line'],
    visualNoteRu: 'Синие штрихи и пятна образуют свободную композицию. Плотные скопления линий чередуются с почти незатронутыми участками бумаги, создавая ощущение движения и глубины.',
    visualNoteEn: 'Blue strokes and marks form a free composition. Dense clusters of lines alternate with almost untouched areas of paper, creating a sense of movement and depth.',
  },
  // YP-006, 007, 009–011: visual review of catalogue and exhibition screenshots; inscriptions and technique remain unverified.
  'YP-006': {
    motifs: ['figure', 'colour-line'],
    visualNoteRu: 'Вертикальные силуэты нескольких фигур образуют тесную группу. Их светлые контуры проступают на фоне густой охристо-зеленоватой штриховки.',
    visualNoteEn: 'The upright silhouettes of several figures form a close group. Their light contours emerge against dense ochre and greenish hatching.',
  },
  'YP-007': {
    motifs: ['space', 'colour-line'],
    visualNoteRu: 'Светлые перекладины стула проступают среди неровных охристых пятен. Геометрия предмета противопоставлена свободным, текучим очертаниям окружающих форм.',
    visualNoteEn: 'The light crossbars of a chair emerge among irregular ochre patches. The geometry of the object contrasts with the free, flowing contours around it.',
  },
  'YP-009': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Небольшая фигура, намеченная красновато-коричневыми штрихами, сосредоточена в центре светлого листа. Протяжённая горизонтальная линия подчёркивает её положение в пространстве.',
    visualNoteEn: 'A small figure traced in reddish-brown strokes occupies the centre of a light sheet. An extended horizontal line emphasises its position in space.',
  },
  'YP-010': {
    motifs: ['figure', 'nature'],
    visualNoteRu: 'Женская фигура показана со спины, с чуть склонённой головой. Плотные штрихи волос и цветов контрастируют с лёгкими, прерывистыми линиями тела; большая часть листа остаётся свободной.',
    visualNoteEn: 'A female figure is seen from behind, her head slightly bowed. Dense strokes describing the hair and flowers contrast with the delicate, broken lines of the body; much of the sheet remains open.',
    techniqueHypothesisRu: 'Похоже на рисунок сангиной; подтверждение по оригиналу необходимо.',
    techniqueHypothesisEn: 'Looks similar to a sanguine drawing; confirmation from the original is needed.',
  },
  'YP-011': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'На светлом листе две группы красновато-коричневых фигур и штрихов разделены свободным промежутком. Внимание перемещается от более плотного пятна слева к фигуративному мотиву справа.',
    visualNoteEn: 'Two groups of reddish-brown figures and strokes are separated by an open interval on the light sheet. The eye moves from the denser cluster on the left to the figurative motif on the right.',
  },
  // YP-012–016: provisional visual descriptions from the catalogue screenshot.
  'YP-012': {
    motifs: ['figure', 'colour-line'],
    visualNoteRu: 'Красноватые штрихи намечают поворот человеческой фигуры. Более плотные участки рисунка в верхней и средней части переходят в лёгкие, почти исчезающие контуры.',
    visualNoteEn: 'Reddish strokes suggest the turn of a human figure. Denser areas in the upper and middle sections give way to light, almost disappearing contours.',
  },
  'YP-013': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Фигурные мотивы в правой части листа соседствуют с лёгкими линиями и пятнами слева. Горизонтальный формат и неравномерная плотность штрихов создают ощущение протяжённого пространства.',
    visualNoteEn: 'Figurative motifs on the right of the sheet sit alongside light lines and marks on the left. The horizontal format and varying density of strokes suggest an extended space.',
  },
  'YP-014': {
    motifs: ['colour-line', 'space'],
    visualNoteRu: 'Небольшое прямоугольное изображение в синих тонах окружено широкими светлыми полями. Неровные края бумаги и мелкие цветовые отметки рядом с центральным мотивом усиливают контраст между геометрией изображения и фактурой листа.',
    visualNoteEn: 'A small rectangular image in blue tones is surrounded by broad pale margins. The irregular paper edges and small coloured marks near the central motif emphasise the contrast between the geometry of the image and the texture of the sheet.',
  },
  'YP-015': {
    motifs: ['colour-line', 'space'],
    visualNoteRu: 'Внутри небольшого синего прямоугольника насыщенные пятна соседствуют со светлыми участками. Широкое поле бумаги с неровным краем придаёт камерному изображению особую выразительность.',
    visualNoteEn: 'Within a small blue rectangle, saturated patches sit alongside lighter areas. The broad, irregular-edged paper margin lends the intimate image a distinctive presence.',
  },
  'YP-016': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Небольшой мотив в тёплых красноватых тонах расположен на светлом листе. Свободные поля вокруг него подчёркивают компактность композиции и направленность её линий.',
    visualNoteEn: 'A small motif in warm reddish tones occupies a pale sheet. The open margins around it emphasise the compact composition and the direction of its lines.',
  },
  // YP-017–021: preliminary observations from the catalogue overview.
  'YP-017': {
    motifs: ['figure', 'colour-line'],
    visualNoteRu: 'Композиция выдержана в насыщенных охристо-оранжевых тонах. Фигурный мотив в средней части почти сливается с окружающими пятнами; изображение строится на тональных переходах внутри одного цветового диапазона.',
    visualNoteEn: 'The composition is rendered in saturated ochre and orange tones. A figurative motif near the centre almost merges with the surrounding patches; the image relies on tonal shifts within a single colour range.',
  },
  'YP-018': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Небольшой красноватый мотив расположен на вертикальном светлом листе. Свободное поле бумаги окружает группу штрихов, подчёркивая её компактность и ощущение движения.',
    visualNoteEn: 'A small reddish motif occupies a pale vertical sheet. Open paper surrounds the cluster of strokes, emphasising its compactness and sense of movement.',
  },
  'YP-019': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'В центре небольшого светлого листа сосредоточена группа тёплых цветовых пятен и линий. Свободные поля придают композиции лёгкость, а разнонаправленные штрихи создают впечатление движения.',
    visualNoteEn: 'A cluster of warm-coloured marks and lines occupies the centre of a small pale sheet. Open margins lend the composition lightness, while strokes in different directions suggest movement.',
  },
  'YP-020': {
    authorPassepartout: true,
    motifs: ['figure', 'space', 'colour-line'],
    visualNoteRu: 'В вертикальной композиции тёплые красновато-охристые формы сосредоточены преимущественно слева и в центре. Фигурные контуры соседствуют с широким светлым полем справа, создавая асимметричное равновесие.',
    visualNoteEn: 'In this vertical composition, warm reddish-ochre forms are concentrated mostly on the left and in the centre. Figurative contours sit alongside a broad pale area on the right, creating an asymmetrical balance.',
  },
  'YP-021': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Красноватые фигурные мотивы и более плотные вертикальные линии образуют компактную группу на горизонтальном листе. Светлые поля отделяют эту небольшую сцену от краёв бумаги.',
    visualNoteEn: 'Reddish figurative motifs and denser vertical lines form a compact group on a horizontal sheet. Pale margins separate this small scene from the edges of the paper.',
  },
  // YP-022–026: preliminary visual observations from the catalogue overview.
  'YP-022': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Небольшое скопление красновато-коричневых штрихов в центре горизонтального листа постепенно растворяется в более лёгких линиях. Широкие светлые поля усиливают ощущение тишины и дистанции.',
    visualNoteEn: 'A small cluster of reddish-brown strokes at the centre of the horizontal sheet gradually dissolves into lighter lines. Broad pale margins enhance the sense of stillness and distance.',
  },
  'YP-023': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'На вертикальном светлом листе выделяется небольшой красноватый силуэт. Отдельное тёплое пятно выше и левее основного мотива создаёт дополнительный композиционный акцент.',
    visualNoteEn: 'A small reddish silhouette stands out on the pale vertical sheet. A separate warm-toned mark above and to the left of the main motif creates a secondary compositional accent.',
  },
  'YP-024': {
    motifs: ['figure', 'colour-line'],
    visualNoteRu: 'Лёгкие красноватые контуры в верхней части листа сменяются более плотными группами штрихов внизу. Вертикальное движение линий связывает отдельные фигурные мотивы.',
    visualNoteEn: 'Light reddish contours in the upper part of the sheet give way to denser clusters of strokes below. The vertical movement of the lines connects the individual figurative motifs.',
  },
  'YP-025': {
    motifs: ['figure', 'colour-line', 'space'],
    visualNoteRu: 'Светлый силуэт выделяется внутри насыщенного оранжево-охристого поля. Неровные границы цветового пятна и широкие поля бумаги подчёркивают контраст между фигурой и окружающим пространством.',
    visualNoteEn: 'A pale silhouette stands out within a saturated orange-ochre field. The irregular edges of the coloured area and broad paper margins emphasise the contrast between the figure and the surrounding space.',
  },
  'YP-026': {
    motifs: ['figure', 'colour-line'],
    visualNoteRu: 'Сидящая фигура со склонённой головой намечена свободными красноватыми линиями. Более плотная штриховка волос и нижней части композиции противопоставлена лёгкому контуру плеча и корпуса.',
    visualNoteEn: 'A seated figure with a bowed head is outlined in free reddish lines. Denser hatching in the hair and lower part of the composition contrasts with the delicate contours of the shoulder and torso.',
  },
  // YP-027–031: preliminary visual descriptions from the catalogue screenshot; fine details remain unverified.
  'YP-027': {
    motifs: ['figure', 'space', 'colour-line'],
    visualNoteRu: 'Тёмный вертикальный силуэт выделяется правее центра охристого поля. Небольшие пятна по краям листа уравновешивают композицию, не нарушая её свободного пространства.',
    visualNoteEn: 'A dark upright silhouette stands out to the right of centre in an ochre field. Small marks near the edges balance the composition without disturbing its open space.',
  },
  'YP-028': {
    motifs: ['figure', 'colour-line'],
    visualNoteRu: 'Несколько фигурных контуров проступают на тёплом оранжевом фоне. Диагональные линии связывают центральные мотивы, а более плотные штрихи в нижней части удерживают горизонтальную композицию.',
    visualNoteEn: 'Several figurative outlines emerge against a warm orange ground. Diagonal lines connect the central motifs, while denser strokes in the lower area anchor the horizontal composition.',
  },
  'YP-029': {
    motifs: ['figure', 'colour-line'],
    visualNoteRu: 'Согнутая фигура со склонённой головой заключена в округлое красновато-охристое пятно. Плотная верхняя часть композиции постепенно переходит в вытянутые, более лёгкие штрихи внизу.',
    visualNoteEn: 'A bent figure with a bowed head is enclosed in a rounded reddish-ochre area. The dense upper part gradually gives way to elongated, lighter strokes below.',
  },
  'YP-030': {
    authorPassepartout: true,
    motifs: ['figure', 'fantasy', 'space'],
    visualNoteRu: 'Небольшая фигура в тёплых оранжевых тонах словно удерживается в воздухе. Разнонаправленные линии и согнутые конечности передают движение, а свободное поле бумаги усиливает ощущение невесомости.',
    visualNoteEn: 'A small figure in warm orange tones seems suspended in the air. Lines extending in different directions and bent limbs suggest movement, while the open paper enhances the sense of weightlessness.',
  },
  'YP-031': {
    motifs: ['figure', 'space', 'colour-line'],
    visualNoteRu: 'На светлом листе едва намеченный вертикальный силуэт противопоставлен насыщенному красноватому пятну в верхней части. Тонкие линии вокруг фигуры и обширные свободные поля создают впечатление незавершённого жеста.',
    visualNoteEn: 'On a pale sheet, a faint upright silhouette contrasts with a saturated reddish mark in the upper area. Fine lines around the figure and broad open margins suggest an unfinished gesture.',
  },
  // YP-032–033 and 035–037: provisional visual descriptions from the catalogue overview.
  'YP-032': {
    motifs: ['colour-line', 'space'],
    visualNoteRu: 'В верхней половине вертикального листа сосредоточены приглушённые зеленоватые пятна. Ниже проступают округлые формы и тонкие, едва заметные линии. Переход от плотного цветового пятна к светлому пространству придаёт композиции глубину.',
    visualNoteEn: 'Muted greenish patches are concentrated in the upper half of the vertical sheet. Rounded forms and barely visible lines emerge below. The transition from dense colour to pale open space lends the composition depth.',
  },
  'YP-033': {
    motifs: ['colour-line', 'space'],
    visualNoteRu: 'Тёплые красновато-оранжевые пятна и пересекающиеся линии образуют плотную группу в средней части горизонтального листа. По краям рисунок становится свободнее, оставляя светлые поля.',
    visualNoteEn: 'Warm reddish-orange marks and intersecting lines form a dense cluster in the middle of the horizontal sheet. Towards the edges the drawing becomes looser, leaving pale margins.',
  },
  'YP-034': {
    motifs: ['figure', 'fantasy'],
    visualNoteRu: 'Крылатая фигура, словно зависшая в воздухе, удерживает тонкую нить. Плотная штриховка центрального образа контрастирует с едва различимыми очертаниями окружающих фигур.',
    visualNoteEn: 'A winged figure, seemingly suspended in the air, holds a fine thread. The dense hatching of the central figure contrasts with the faint outlines of the surrounding forms.',
    // Research note (unverified): the red mark appears to be accompanied by characters resembling “05”.
    // Check the original and comparable inscriptions before interpreting or dating this work.
  },
  'YP-035': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Два вертикальных фигурных мотива, различающихся плотностью штриховки, объединены группой тёплых пятен в нижней части. Светлый промежуток между ними придаёт камерной сцене пространственный ритм.',
    visualNoteEn: 'Two upright figurative motifs of differing density are linked by a group of warm marks in the lower area. The pale interval between them gives the intimate scene a spatial rhythm.',
  },
  'YP-036': {
    motifs: ['figure', 'space', 'colour-line'],
    visualNoteRu: 'Вертикальный фигурный мотив расположен правее центра светлого листа. Более насыщенные красноватые штрихи в верхней части силуэта перекликаются с отдельными охристыми пятнами слева, сохраняя асимметрию композиции.',
    visualNoteEn: 'An upright figurative motif sits to the right of centre on a pale sheet. Richer reddish strokes in the upper part of the silhouette echo separate ochre marks on the left, maintaining the asymmetry of the composition.',
  },
  'YP-037': {
    motifs: ['figure', 'colour-line', 'space'],
    visualNoteRu: 'В насыщенном охристом поле различимы мягкие округлые очертания и более тёмные участки по краям. Плавные тональные переходы связывают центральную форму с окружающим пространством.',
    visualNoteEn: 'Soft rounded contours and darker areas near the edges are discernible within a saturated ochre field. Gradual tonal transitions connect the central form to the surrounding space.',
  },
  // YP-038–042: preliminary observations from enlarged catalogue screenshot, not full-resolution originals.
  'YP-038': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Красноватая фигура в правой части горизонтального листа противопоставлена лёгким линиям, уходящим влево. Свободное пространство вокруг них подчёркивает разницу между плотностью силуэта и едва намеченными контурами.',
    visualNoteEn: 'A reddish figure on the right of the horizontal sheet contrasts with delicate lines extending to the left. The open space around them accentuates the difference between the dense silhouette and faint contours.',
  },
  'YP-039': {
    motifs: ['figure', 'colour-line'],
    visualNoteRu: 'Вертикальный человеческий силуэт возникает среди прерывистых красноватых штрихов. Более плотные пятна слева и в нижней части соседствуют с почти исчезающим контуром справа.',
    visualNoteEn: 'An upright human silhouette emerges among broken reddish strokes. Denser marks on the left and in the lower area sit alongside an almost disappearing contour on the right.',
  },
  'YP-040': {
    authorPassepartout: true,
    motifs: ['figure', 'space'],
    visualNoteRu: 'Небольшая оранжево-красная фигура на светлом листе показана в динамичной позе. Поднятая рука и разнонаправленные линии силуэта создают ощущение движения, усиленное свободными полями бумаги.',
    visualNoteEn: 'A small orange-red figure on a pale sheet is shown in a dynamic pose. A raised arm and lines extending in different directions suggest movement, emphasised by the open paper margins.',
  },
  'YP-041': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Два фигурных мотива расположены рядом с предметами, напоминающими стулья. Вертикали и диагонали соединяют фигуры и предметы в единую камерную сцену, сохраняя светлый промежуток между ними.',
    visualNoteEn: 'Two figurative motifs appear beside objects resembling chairs. Vertical and diagonal lines unite the figures and objects in an intimate scene while retaining a pale interval between them.',
  },
  'YP-042': {
    motifs: ['figure', 'space', 'colour-line'],
    visualNoteRu: 'Фигура в горизонтальной, словно полулежащей позе обозначена тёплыми красноватыми линиями. Плотное пятно в области головы контрастирует с лёгкими контурами корпуса и окружающим светлым пространством.',
    visualNoteEn: 'A figure in a horizontal, seemingly reclining pose is traced in warm reddish lines. A dense mark around the head contrasts with the delicate contours of the body and the surrounding pale space.',
  },
  // YP-043–047: preliminary visual descriptions from the enlarged catalogue screenshot.
  'YP-043': {
    motifs: ['colour-line', 'space'],
    visualNoteRu: 'В небольшом синем прямоугольнике светлое пятно справа напоминает очертания лица. Насыщенное синее поле противопоставлено широким светлым полям листа с неровными краями.',
    visualNoteEn: 'Within a small blue rectangle, a pale area on the right recalls the contours of a face. The saturated blue field contrasts with broad pale margins and irregular paper edges.',
  },
  'YP-044': {
    motifs: ['colour-line', 'space'],
    visualNoteRu: 'Светлые и тёмные синие пятна образуют неоднородное изображение внутри небольшого прямоугольника. Широкие поля и отдельные цветовые отметки на бумаге связывают центральную композицию с фактурой листа.',
    visualNoteEn: 'Light and dark blue patches form a varied image within a small rectangle. Broad margins and isolated colour marks on the paper connect the central composition with the texture of the sheet.',
  },
  'YP-045': {
    motifs: ['space', 'colour-line'],
    visualNoteRu: 'Красновато-коричневая архитектурная композиция выстроена вокруг высокой башни с куполообразным завершением. Плотная группа строений внизу противопоставлена более свободному светлому пространству над ней.',
    visualNoteEn: 'A reddish-brown architectural composition is arranged around a tall tower with a dome-like top. The dense cluster of buildings below contrasts with the more open pale space above.',
  },
  'YP-046': {
    motifs: ['figure', 'space'],
    visualNoteRu: 'Лёгкие красноватые линии и небольшие пятна растянуты вдоль горизонтального листа. Более выраженный вертикальный мотив справа уравновешивает рассеянные штрихи слева.',
    visualNoteEn: 'Delicate reddish lines and small marks extend across the horizontal sheet. A more pronounced upright motif on the right balances scattered strokes on the left.',
  },
  'YP-047': {
    motifs: ['figure', 'colour-line'],
    visualNoteRu: 'Фигурный мотив в средней части горизонтальной композиции проступает среди близких по тону охристо-оранжевых пятен. Мягкие переходы между светлыми и тёмными участками подчёркивают округлые очертания центральной формы.',
    visualNoteEn: 'A figurative motif in the middle of the horizontal composition emerges among closely related ochre and orange patches. Soft transitions between light and dark areas emphasise the rounded contours of the central form.',
  },
  // YP-048–051: preliminary visual descriptions from the enlarged catalogue screenshot.
  'YP-048': {
    motifs: ['figure', 'colour-line', 'space'],
    visualNoteRu: 'Сидящая фигура со склонённой головой намечена лёгкими красноватыми линиями. Более плотное пятно в верхней части силуэта контрастирует с открытыми участками бумаги; свободные штрихи внизу обозначают опору фигуры.',
    visualNoteEn: 'A seated figure with a bowed head is traced in delicate reddish lines. A denser patch in the upper part of the silhouette contrasts with open areas of paper; loose strokes below suggest the figure’s support.',
  },
  'YP-049': {
    motifs: ['figure', 'space', 'colour-line'],
    visualNoteRu: 'Наклонённая вперёд фигура образует вытянутый силуэт в центре светлого листа. Тёплые охристые линии подчёркивают изгиб корпуса, а рассеянные штрихи у краёв оставляют пространство вокруг основного мотива свободным.',
    visualNoteEn: 'A figure leaning forward forms an elongated silhouette in the centre of a pale sheet. Warm ochre lines emphasise the curve of the torso, while scattered strokes near the edges leave open space around the central motif.',
  },
  'YP-050': {
    authorPassepartout: true,
    motifs: ['colour-line', 'space'],
    visualNoteRu: 'Несколько красновато-коричневых пятен и едва заметных линий распределены по горизонтальному листу. Более плотные участки слева и справа внизу разделены обширным светлым промежутком, благодаря которому отдельные формы воспринимаются особенно отчётливо.',
    visualNoteEn: 'Several reddish-brown marks and barely visible lines are distributed across a horizontal sheet. Denser areas on the left and lower right are separated by a broad pale interval, making the individual forms especially distinct.',
  },
  'YP-051': {
    authorPassepartout: true,
    motifs: ['figure', 'space', 'colour-line'],
    visualNoteRu: 'Две группы тёплых красноватых штрихов по сторонам листа обрамляют более светлое центральное пространство. Среди пересекающихся линий различимы фигурные мотивы; плотность рисунка меняется от края к центру композиции.',
    visualNoteEn: 'Two groups of warm reddish strokes at the sides of the sheet frame a paler central space. Figurative motifs are discernible among intersecting lines; the density of the drawing changes from the edges towards the centre of the composition.',
  },
};

// Provisional editorial titles: NOT authored or approved by Yuri Podolin.
// This map is the single source of truth for titles in both languages.
const editorialTitles: Record<string, { ru: string; en: string }> = {
  'YP-001': { ru: 'Между отражениями', en: 'Between Reflections' },
  'YP-002': { ru: 'Ритм цветения', en: 'Rhythm of Bloom' },
  'YP-003': { ru: 'Ускользающая линия', en: 'Elusive Line' },
  'YP-004': { ru: 'Бумажный парус', en: 'Paper Sail' },
  'YP-005': { ru: 'Синий разговор', en: 'A Conversation in Blue' },
  'YP-006': { ru: 'В саду', en: 'In the Garden' },
  'YP-007': { ru: 'Присутствие', en: 'Presence' },
  'YP-009': { ru: 'Перед движением', en: 'Before Movement' },
  'YP-010': { ru: 'Тихий букет', en: 'Quiet Bouquet' },
  'YP-011': { ru: 'На расстоянии взгляда', en: 'A Glance Apart' },
  'YP-012': { ru: 'Поворот', en: 'The Turn' },
  'YP-013': { ru: 'В стороне', en: 'Apart' },
  'YP-014': { ru: 'Глубина синего', en: 'Depth of Blue' },
  'YP-015': { ru: 'Пятно света', en: 'A Patch of Light' },
  'YP-016': { ru: 'Навстречу', en: 'Reaching Out' },
  'YP-017': { ru: 'Охристый вечер', en: 'Ochre Evening' },
  'YP-018': { ru: 'На нитях ветра', en: 'On Threads of Wind' },
  'YP-019': { ru: 'Беспечный полёт', en: 'Carefree Flight' },
  'YP-020': { ru: 'Разговор без слов', en: 'Wordless Conversation' },
  'YP-021': { ru: 'По ту сторону стула', en: 'Beyond the Chair' },
  'YP-022': { ru: 'В тишине', en: 'In Stillness' },
  'YP-023': { ru: 'Сердце на ниточке', en: 'A Heart on a String' },
  'YP-024': { ru: 'Минутное раздумье', en: 'A Moment of Thought' },
  'YP-025': { ru: 'Укрытие', en: 'Shelter' },
  'YP-026': { ru: 'Линия плеча', en: 'Line of the Shoulder' },
  'YP-027': { ru: 'Невысказанное', en: 'Unspoken' },
  'YP-028': { ru: 'Встречный жест', en: 'A Gesture Returned' },
  'YP-029': { ru: 'Внутренний голос', en: 'Inner Voice' },
  'YP-030': { ru: 'Вверх по ветру', en: 'Upwind' },
  'YP-031': { ru: 'На полпути к полёту', en: 'Halfway to Flight' },
  'YP-032': { ru: 'В тени сада', en: 'In the Garden Shade' },
  'YP-033': { ru: 'Диагональ покоя', en: 'Diagonal of Rest' },
  'YP-034': { ru: 'Нить полёта', en: 'Thread of Flight' },
  'YP-035': { ru: 'Между двумя жестами', en: 'Between Two Gestures' },
  'YP-036': { ru: 'Взгляд через плечо', en: 'Over the Shoulder' },
  'YP-037': { ru: 'Пространство тела', en: 'Space of the Body' },
  'YP-038': { ru: 'Пауза', en: 'Pause' },
  'YP-039': { ru: 'Намеченный силуэт', en: 'Sketched Silhouette' },
  'YP-040': { ru: 'Приношение', en: 'Offering' },
  'YP-041': { ru: 'Два голоса', en: 'Two Voices' },
  'YP-042': { ru: 'Бережно', en: 'With Care' },
  'YP-043': { ru: 'Лицо в синеве', en: 'Face in Blue' },
  'YP-044': { ru: 'Отражение в синем', en: 'Reflection in Blue' },
  'YP-045': { ru: 'Купол над городом', en: 'Dome Above the City' },
  'YP-046': { ru: 'Точка равновесия', en: 'Point of Balance' },
  'YP-047': { ru: 'Пауза с веером', en: 'A Pause with a Fan' },
  'YP-048': { ru: 'Линия покоя', en: 'Line of Repose' },
  'YP-049': { ru: 'Склонившись', en: 'Leaning Forward' },
  'YP-050': { ru: 'На границе видимого', en: 'At the Edge of Visibility' },
  'YP-051': { ru: 'Тишина между линиями', en: 'Silence Between Lines' },
};

// YP-008 is intentionally EXCLUDED from the catalogue at the owner's request.
// Do not fill the gap or renumber the remaining artworks.
export const artworks: Artwork[] = Array.from({ length: 51 }, (_, index) => {
  const num = String(index + 1).padStart(3, '0');
  const id = `YP-${num}`;
  return { id, image: `/art/yp-${num}.jpg`, ...workingRecords[id], proposedTitleRu: editorialTitles[id]?.ru, proposedTitleEn: editorialTitles[id]?.en };
}).filter((art) => art.id !== 'YP-008');

const featuredIds = ['YP-001', 'YP-002', 'YP-005', 'YP-006', 'YP-007'];
export const featuredArtworks = featuredIds
  .map((id) => artworks.find((art) => art.id === id))
  .filter((art): art is Artwork => art !== undefined);

export const displayTitle = (art: Artwork, lang: 'ru' | 'en' = 'ru') =>
  lang === 'ru'
    ? art.proposedTitleRu ?? `Произведение ${art.id}`
    : art.proposedTitleEn ?? `Artwork ${art.id}`;


// Provisional editorial selections based on visual observations; not artist-defined series.
// A work may appear in several selections. All works remain available in the complete catalogue.
export const thematicSelections = [
  { id: 'gesture', ru: 'Фигура и жест', en: 'Figure and gesture', artworkIds: ['YP-004', 'YP-009', 'YP-010', 'YP-012', 'YP-024', 'YP-026', 'YP-029', 'YP-031', 'YP-036', 'YP-038', 'YP-039', 'YP-042', 'YP-048', 'YP-049'] },
  { id: 'scenes', ru: 'Камерные сцены', en: 'Intimate scenes', artworkIds: ['YP-001', 'YP-006', 'YP-011', 'YP-013', 'YP-020', 'YP-021', 'YP-028', 'YP-035', 'YP-041', 'YP-051'] },
  { id: 'movement', ru: 'Движение и полёт', en: 'Movement and flight', artworkIds: ['YP-009', 'YP-016', 'YP-018', 'YP-019', 'YP-023', 'YP-030', 'YP-031', 'YP-034', 'YP-040'] },
  { id: 'blue', ru: 'Синие миниатюры', en: 'Blue miniatures', artworkIds: ['YP-014', 'YP-015', 'YP-043', 'YP-044'] },
  { id: 'colour', ru: 'Цветовые поля', en: 'Fields of colour', artworkIds: ['YP-002', 'YP-007', 'YP-017', 'YP-025', 'YP-027', 'YP-028', 'YP-029', 'YP-032', 'YP-037', 'YP-047'] },
  { id: 'line', ru: 'Линия и пространство', en: 'Line and space', artworkIds: ['YP-003', 'YP-005', 'YP-013', 'YP-022', 'YP-033', 'YP-038', 'YP-039', 'YP-046', 'YP-050', 'YP-051'] },
  { id: 'objects', ru: 'Предметы и архитектура', en: 'Objects and architecture', artworkIds: ['YP-001', 'YP-007', 'YP-021', 'YP-041', 'YP-045'] },
];
