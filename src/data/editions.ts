import classicElvgrenImg from '../assets/images/pinup_classic_elvgren_1794513635350.jpg';
import travelPosterImg from '../assets/images/pinup_travel_poster_1794513635244.jpg';
import magazineCoverImg from '../assets/images/pinup_magazine_cover_1794513634261.jpg';

import markkleebergElvgrenImg from '../../app/src/main/res/drawable/markkleeberg_pinup_elvgren_1797080508870.jpg';
import markkleebergLithographImg from '../../app/src/main/res/drawable/markkleeberg_pinup_lithograph_1797080534514.jpg';
import markkleebergVargasImg from '../../app/src/main/res/drawable/markkleeberg_pinup_vargas_1797080510530.jpg';

import courtyardElvgrenImg from '../../app/src/main/res/drawable/courtyard_pinup_elvgren_1797312061987.jpg';
import courtyardLithographImg from '../../app/src/main/res/drawable/courtyard_pinup_lithograph_1797312061484.jpg';
import courtyardVargasImg from '../../app/src/main/res/drawable/courtyard_pinup_vargas_1797312062329.jpg';

import highlandElvgrenImg from '../../app/src/main/res/drawable/highland_pinup_elvgren_1798185537684.jpg';
import highlandLithographImg from '../../app/src/main/res/drawable/highland_pinup_lithograph_1798185555151.jpg';
import highlandVargasImg from '../../app/src/main/res/drawable/highland_pinup_vargas_1798185537588.jpg';

export interface PinUpEdition {
  id: 'elvgren' | 'lithograph' | 'editorial';
  index: string;
  shortLabel: string;
  title: string;
  era: string;
  technique: string;
  aspect: '4:3' | '3:4';
  image: string;
  defaultHeadline: string;
  defaultCaption: string;
  palette: { hex: string; name: string }[];
  summary: string;
}

export interface PinUpScene {
  id: 'highland' | 'courtyard' | 'markkleeberg' | 'subway';
  tabLabel: string;
  kicker: string;
  heroTitle: string;
  heroLead: string;
  originalPhoto: string;
  originalAlt: string;
  originalTitle: string;
  originalDescription: string;
  originalAspect: '4:3' | '3:4';
  specFrameLabel: string;
  specFormatsLabel: string;
  portraitObjectPosition: string;
  editions: PinUpEdition[];
}

export const PINUP_SCENES: PinUpScene[] = [
  {
    id: 'highland',
    tabLabel: 'Солнечный луг',
    kicker: 'Стилизация фотографии · Солнечный пинап 1950-х',
    heroTitle: 'Солнечное пастбище в стиле пинап',
    heroLead:
      'Пасмурный снимок с пушистыми шотландскими коровами превращён в яркие солнечные иллюстрации 1950-х годов — с чистым голубым небом, тёплым светом на траве и героиней в нарядах синих оттенков.',
    originalPhoto: '/assets/aistudio/IMG-20251101-WA0103_f3bc35f6.jpg',
    originalAlt: 'Исходная фотография пастбища с тремя шотландскими коровами в пасмурную погоду',
    originalTitle: 'Референс пастбища с коровами',
    originalDescription:
      'Опорная композиция кадра: три длинношёрстные коровы на зелёном лугу, деревянная ограда слева, тонкий забор пастбища, осенняя лесополоса и дальние здания с красными крышами и трубой.',
    originalAspect: '4:3',
    specFrameLabel: 'Пастбище (4:3)',
    specFormatsLabel: '4:3 и 3:4 PNG / JPG',
    portraitObjectPosition: 'object-[50%_center]',
    editions: [
      {
        id: 'elvgren',
        index: '01',
        shortLabel: 'Живопись Элвгрена',
        title: 'Солнечная гуашь в духе Гила Элвгрена',
        era: 'США, середина 1950-х',
        technique: 'Масло и гуашь',
        aspect: '4:3',
        image: highlandElvgrenImg,
        defaultHeadline: 'Солнечный день на лугу',
        defaultCaption: 'Летняя серия · Издание 1956',
        palette: [
          { hex: '#5BA4DA', name: 'Голубой клетчатый' },
          { hex: '#233F70', name: 'Глубокий синий' },
          { hex: '#E4C185', name: 'Солнечный свет' },
          { hex: '#889E3D', name: 'Луговая трава' },
        ],
        summary:
          'Пасмурное небо сменилось ясной лазурью с тёплыми облаками, а луг залило золотое солнце. Все три пушистые коровы остались на своих местах рядом с улыбающейся героиней в голубой клетчатой блузке, синих шортах, синей повязке и с букетом ромашек.',
      },
      {
        id: 'lithograph',
        index: '02',
        shortLabel: 'Плакат-литография',
        title: 'Европейский солнечный плакат и литография',
        era: 'Европа, 1954–1958',
        technique: 'Цветная литография',
        aspect: '4:3',
        image: highlandLithographImg,
        defaultHeadline: 'Пикник на пастбище',
        defaultCaption: 'Загородная афиша · Лист № 02',
        palette: [
          { hex: '#598FCC', name: 'Васильковое платье' },
          { hex: '#A5CBE6', name: 'Небесный кардиган' },
          { hex: '#4B97B8', name: 'Ясное небо' },
          { hex: '#C6B03D', name: 'Осенняя охра' },
        ],
        summary:
          'Яркий загородный плакат середины века с чётким контуром тушью и чистыми цветовыми пятнами: солнечные облака над красными крышами, три знакомые коровы на жёлто-зелёной траве и героиня в васильковом платье с голубым кардиганом и корзинкой.',
      },
      {
        id: 'editorial',
        index: '03',
        shortLabel: 'Журнальная обложка',
        title: 'Эдиториал и аэрография Альберто Варгаса',
        era: 'Глянец 1950-х',
        technique: 'Аэрография и пастель',
        aspect: '3:4',
        image: highlandVargasImg,
        defaultHeadline: 'В синих тонах',
        defaultCaption: 'Иллюстрированный альманах · Выпуск VII',
        palette: [
          { hex: '#88B4DC', name: 'Небесно-голубой' },
          { hex: '#1F539A', name: 'Королевский синий' },
          { hex: '#E9CFA1', name: 'Соломенная шляпа' },
          { hex: '#D9AE68', name: 'Тёплый полдень' },
        ],
        summary:
          'Вертикальная журнальная композиция с мягким солнечным свечением: светлая пушистая корова на переднем плане, тёмная на фоне, яркое голубое небо и героиня в приталенном платье небесно- и королевско-синего оттенков с белым воротником и соломенной шляпкой.',
      },
    ],
  },
  {
    id: 'courtyard',
    tabLabel: 'Двор с ёлкой',
    kicker: 'Стилизация фотографии · Рождество 1950-х',
    heroTitle: 'Кирпичный двор и ёлка в стиле пинап',
    heroLead:
      'Ваш снимок исторического кирпичного двора с нарядной ёлкой перенесён в три винтажные техники 1950-х годов — с сохранением арочных окон, тёплого света в корпусах, брусчатки и рождественских игрушек.',
    originalPhoto: '/assets/aistudio/IMG_20261214_084343_a2fe424d.jpg',
    originalAlt: 'Исходная фотография кирпичного двора с новогодней ёлкой',
    originalTitle: 'Референс кирпичного двора',
    originalDescription:
      'Опорная архитектура кадра: полосатая кладка из жёлтого и красного кирпича, арочные окна с тёплым светом, круглое окно над деревянной дверью, брусчатка и нарядная ёлка с синим шпилем.',
    originalAspect: '3:4',
    specFrameLabel: 'Двор с ёлкой (3:4)',
    specFormatsLabel: '3:4 PNG / JPG',
    portraitObjectPosition: 'object-center',
    editions: [
      {
        id: 'elvgren',
        index: '01',
        shortLabel: 'Живопись Элвгрена',
        title: 'Праздничная гуашь в духе Гила Элвгрена',
        era: 'США, середина 1950-х',
        technique: 'Масло и гуашь',
        aspect: '3:4',
        image: courtyardElvgrenImg,
        defaultHeadline: 'Огни зимнего двора',
        defaultCaption: 'Праздничная открытка · Серия 1956',
        palette: [
          { hex: '#9E1B24', name: 'Бархатный алый' },
          { hex: '#284B32', name: 'Хвойный зелёный' },
          { hex: '#D8B778', name: 'Охристый кирпич' },
          { hex: '#F4EFE4', name: 'Меховой белый' },
        ],
        summary:
          'Тёплая масляная иллюстрация 1950-х: полосатые кирпичные фасады и мшистая брусчатка сохранены в мягкой живописной манере, а у ёлки с разноцветными шарами появилась героиня в красном бархатном платье с белым мехом и подарком.',
      },
      {
        id: 'lithograph',
        index: '02',
        shortLabel: 'Плакат-литография',
        title: 'Европейский зимний плакат и литография',
        era: 'Европа, 1954–1958',
        technique: 'Цветная литография',
        aspect: '3:4',
        image: courtyardLithographImg,
        defaultHeadline: 'Зима в старом дворе',
        defaultCaption: 'Европейская афиша · Лист № 02',
        palette: [
          { hex: '#A92F2A', name: 'Кирпичный тартан' },
          { hex: '#23523B', name: 'Еловый изумруд' },
          { hex: '#DFB66A', name: 'Тёплый свет окон' },
          { hex: '#63686E', name: 'Гранитная плитка' },
        ],
        summary:
          'Графичный плакат середины века с чётким контуром тушью и плотными цветными пятнами: подсвеченные янтарные окна, синий шпиль ёлки и героиня в клетчатом пальто-тартане и красном берете с коробками подарков.',
      },
      {
        id: 'editorial',
        index: '03',
        shortLabel: 'Журнальная обложка',
        title: 'Эдиториал и аэрография Альберто Варгаса',
        era: 'Глянец 1950-х',
        technique: 'Аэрография и пастель',
        aspect: '3:4',
        image: courtyardVargasImg,
        defaultHeadline: 'Праздничный вечер',
        defaultCaption: 'Иллюстрированный альманах · Выпуск VI',
        palette: [
          { hex: '#1E5B3F', name: 'Изумрудный шёлк' },
          { hex: '#B4232E', name: 'Алый бант' },
          { hex: '#E3B977', name: 'Золотой шар' },
          { hex: '#C78563', name: 'Терракотовая стена' },
        ],
        summary:
          'Воздушная пастельная стилизация для обложки праздничного журнала: мягкое сияние гирлянд на ветвях, тёплые окна во флигеле и героиня в изумрудном коктейльном платье с алым поясом и золотым елочным шаром.',
      },
    ],
  },
  {
    id: 'markkleeberg',
    tabLabel: 'Маркклееберг · Закат',
    kicker: 'Стилизация фотографии · Эстетика 1950-х',
    heroTitle: 'Станция Маркклееберг в стиле пинап',
    heroLead:
      'Ваш закатный снимок перрона с красным шоссейным велосипедом перенесён в три классические техники пинап-иллюстрации середины XX века — с сохранением таблички Markkleeberg, плитки платформы, деревьев и тёплого вечернего света.',
    originalPhoto: '/assets/aistudio/IMG_20261201_163500_36ec34ff.jpg',
    originalAlt: 'Исходная закатная фотография платформы станции Markkleeberg с красным велосипедом',
    originalTitle: 'Референс станции Markkleeberg',
    originalDescription:
      'Опорная композиция кадра: центральный столб с вывеской Markkleeberg и камерой, красный шоссейный велосипед у основания, залитая закатом брусчатка, шумозащитная стена и силуэты деревьев на фоне вечернего неба.',
    originalAspect: '4:3',
    specFrameLabel: 'Markkleeberg (4:3)',
    specFormatsLabel: '4:3 и 3:4 PNG / JPG',
    portraitObjectPosition: 'object-[54%_center]',
    editions: [
      {
        id: 'elvgren',
        index: '01',
        shortLabel: 'Живопись Элвгрена',
        title: 'Закатная гуашь в духе Гила Элвгрена',
        era: 'США, середина 1950-х',
        technique: 'Масло и гуашь',
        aspect: '4:3',
        image: markkleebergElvgrenImg,
        defaultHeadline: 'Закат в Маркклееберге',
        defaultCaption: 'Велопрогулка · Перрон 1956',
        palette: [
          { hex: '#C6312E', name: 'Вишнёвый горошек' },
          { hex: '#E38E52', name: 'Закатная медь' },
          { hex: '#233B59', name: 'Синий деним' },
          { hex: '#889FB5', name: 'Сумеречное небо' },
        ],
        summary:
          'Живописная интерпретация вечернего перрона: тёплое золото заката на брусчатке, мягкие мазки неба и деревьев, узнаваемая табличка Markkleeberg и героиня в алой блузке с белым горошком у вашего красного велосипеда.',
      },
      {
        id: 'lithograph',
        index: '02',
        shortLabel: 'Плакат-литография',
        title: 'Европейский путевой плакат и литография',
        era: 'Европа, 1954–1958',
        technique: 'Цветная литография',
        aspect: '4:3',
        image: markkleebergLithographImg,
        defaultHeadline: 'Маркклееберг на закате',
        defaultCaption: 'Путевая серия · Лист № 02',
        palette: [
          { hex: '#C78E28', name: 'Горчичная юбка' },
          { hex: '#D97B48', name: 'Тёплый кирпич' },
          { hex: '#486073', name: 'Станционный шифер' },
          { hex: '#C83B2B', name: 'Рама велосипеда' },
        ],
        summary:
          'Графичная шелкография середины века с чётким тушевым контуром: стилизованный фонарь слева, геометрия плитки и шумозащитного экрана с оригинальными граффити, а на платформе у велосипеда — путешественница с бумажной картой.',
      },
      {
        id: 'editorial',
        index: '03',
        shortLabel: 'Журнальная обложка',
        title: 'Аэрография и пастель Альберто Варгаса',
        era: 'Глянец 1950-х',
        technique: 'Аэрография и пастель',
        aspect: '3:4',
        image: markkleebergVargasImg,
        defaultHeadline: 'Вечерний рейс',
        defaultCaption: 'Иллюстрированный альманах · Выпуск V',
        palette: [
          { hex: '#397476', name: 'Изумрудный тил' },
          { hex: '#F3B47C', name: 'Персиковый закат' },
          { hex: '#BA312C', name: 'Коралловый платок' },
          { hex: '#E4C28E', name: 'Соломенная шляпка' },
        ],
        summary:
          'Вертикальная плакатная композиция для журнальной обложки: персиково-голубая дымка заката, высокий столб с вывеской Markkleeberg, красный шоссейник и героиня в бирюзовом платье с соломенной шляпкой-канотье.',
      },
    ],
  },
  {
    id: 'subway',
    tabLabel: 'Подземная станция',
    kicker: 'Стилизация фотографии · Эстетика 1950-х',
    heroTitle: 'Станция в стиле классического пинап-арта',
    heroLead:
      'Фотография подземной платформы переведена в три техники винтажной иллюстрации середины XX века — с сохранением геометрии стеклянных стен, прибывающего поезда, часов и стойки информации.',
    originalPhoto: '/assets/aistudio/IMG_20261112_115053_26ca6633.jpg',
    originalAlt: 'Исходная фотография подземной железнодорожной станции',
    originalTitle: 'Референс подземной станции',
    originalDescription:
      'Опорная архитектура кадра: ритм квадратных стеклоблоков, сетчатый потолок, прибывающий состав слева, эскалаторы, круглые часы и красная колонна SOS справа.',
    originalAspect: '4:3',
    specFrameLabel: 'Подземная станция (4:3)',
    specFormatsLabel: '4:3 и 3:4 PNG / JPG',
    portraitObjectPosition: 'object-[70%_center]',
    editions: [
      {
        id: 'elvgren',
        index: '01',
        shortLabel: 'Живопись Элвгрена',
        title: 'Классическая гуашь в духе Гила Элвгрена',
        era: 'США, середина 1950-х',
        technique: 'Масло и гуашь',
        aspect: '4:3',
        image: classicElvgrenImg,
        defaultHeadline: 'Вечерний экспресс',
        defaultCaption: 'Перрон № 1 · Специальное издание 1956',
        palette: [
          { hex: '#A91E2C', name: 'Вишнёвый' },
          { hex: '#E8D5A7', name: 'Тёплый крем' },
          { hex: '#2F5558', name: 'Станционный тил' },
          { hex: '#6E472B', name: 'Кожа чемодана' },
        ],
        summary:
          'Точная архитектурная перспектива подземной станции перенесена в тёплую масляную живопись: световые панели стен приобрели мягкое золотистое свечение, а на платформе у красной стойки SOS появилась героиня в вишнёвом костюме.',
      },
      {
        id: 'lithograph',
        index: '02',
        shortLabel: 'Плакат-литография',
        title: 'Европейский путевой плакат и литография',
        era: 'Европа, 1954–1958',
        technique: 'Цветная литография',
        aspect: '4:3',
        image: travelPosterImg,
        defaultHeadline: 'Точно по расписанию',
        defaultCaption: 'Железнодорожная серия · Лист № 02',
        palette: [
          { hex: '#529396', name: 'Бирюзовое пальто' },
          { hex: '#E9B95B', name: 'Охра и янтарь' },
          { hex: '#C6382C', name: 'Киноварь' },
          { hex: '#F3ECD8', name: 'Бумажный тон' },
        ],
        summary:
          'Стилизация под шелкографию и железнодорожные афиши середины века: чёткий контур тушью, локальные цветовые пятна, ретро-обтекатель поезда и бирюзовое пальто-трапеция на фоне графичных стеклянных блоков.',
      },
      {
        id: 'editorial',
        index: '03',
        shortLabel: 'Журнальная обложка',
        title: 'Эдиториал и аэрография Альберто Варгаса',
        era: 'Глянец 1950-х',
        technique: 'Аэрография и пастель',
        aspect: '3:4',
        image: magazineCoverImg,
        defaultHeadline: 'Билет на скорый',
        defaultCaption: 'Иллюстрированный альманах · Выпуск IV',
        palette: [
          { hex: '#243F5C', name: 'Тёмно-синий в горошек' },
          { hex: '#D1342F', name: 'Алый акцент' },
          { hex: '#F5E5CF', name: 'Персиковый пастель' },
          { hex: '#4B8B82', name: 'Мятная линия' },
        ],
        summary:
          'Вертикальная плакатная композиция с воздушной пастельной дымкой: мягкие переходы аэрографа объединяют потолочную решётку, эскалатор, станционные часы и образ попутчицы с бумажным билетом в руках.',
      },
    ],
  },
];
