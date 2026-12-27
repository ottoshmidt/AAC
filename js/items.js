// @ts-check
/**
 * Picture sets. Each "Guess" game uses one set. Pages of 4 (or 2, see
 * the "Pictures at a time" setting) are cut from a set in order, so related
 * pictures are grouped in runs of 4.
 *
 * Fields:
 *   id     unique within its set; also the image file name
 *   image  path to the picture (SVG, PNG, JPG, WebP)
 *   text   a letter shown instead of a picture (js/letters.js), with `lang`
 *   lang   the language `text` belongs to, so it is spoken in that language
 *   label  text per language: shown under the picture and spoken on selection
 *   audio  optional recorded clip per language, played instead of text-to-speech
 *          (clips recorded with `npm run record` are found by label and voice, see clipFor)
 *
 * Example with a Georgian recording:
 *   { id: 'ball', image: 'assets/images/ball.webp',
 *     label: { ka: 'ბურთი', en: 'Ball', ru: 'Мяч' },
 *     audio: { ka: 'assets/audio/ka/ball.mp3' } }
 *
 * Pictures: the mixed set and a few others are drawn for this app; the rest
 * are Twemoji (CC-BY 4.0), see README. New files must also be added to the
 * PRECACHE list in sw.js so they work offline (tests check this).
 */


import { clips } from './clips.js';

/** Recorded voices a word can be recorded in (npm run record). */
export const RECORDED_VOICES = /** @type {const} */ (['female', 'male']);
/** Voice setting prefix for a recorded voice: 'recorded:female'. */
export const RECORDED_PREFIX = 'recorded:';

/**
 * The recorded voice a voice setting refers to, if any.
 * @param {string} voice  a voice setting ('', device name, 'piper:…', 'recorded:…')
 * @returns {string | undefined}
 */
export function recordedVoiceOf(voice) {
  if (!voice.startsWith(RECORDED_PREFIX)) return undefined;
  const name = voice.slice(RECORDED_PREFIX.length);
  return RECORDED_VOICES.includes(/** @type {any} */ (name)) ? name : undefined;
}

/**
 * How many words of `lang` are recorded in `voice`.
 * @param {string} lang
 * @param {string} voice
 */
export function recordedCount(lang, voice) {
  return Object.keys(clips[lang]?.[voice] ?? {}).length;
}
/**
 * @typedef {object} Item
 * @property {string} id
 * @property {string} [image]
 * @property {string} [text]  a letter, drawn instead of a picture
 * @property {string} [lang]  the language `text` is spoken in
 * @property {Record<string, string>} label
 * @property {Record<string, string>} [audio]
 */

/**
 * @param {string} dir  folder under assets/images ('' for the top level)
 * @returns {(id: string, ka: string, en: string, ru: string, ext?: string) => Item}
 *   `ext` is the picture's file extension (default 'svg')
 */
const inFolder = (dir) => (id, ka, en, ru, ext = 'svg') => ({
  id,
  image: `assets/images/${dir ? dir + '/' : ''}${id}.${ext}`,
  label: { ka, en, ru },
});

/** @type {Record<string, Item[]>} */
export const itemSets = {};

{
  const item = inFolder('');
  itemSets.mixed = [
    // Page 1: fruit
    item('apple', 'ვაშლი', 'Apple', 'Яблоко', 'webp'),
    item('banana', 'ბანანი', 'Banana', 'Банан', 'webp'),
    item('orange', 'ფორთოხალი', 'Orange', 'Апельсин', 'webp'),
    item('grapes', 'ყურძენი', 'Grapes', 'Виноград', 'webp'),
    // Page 2: food
    item('strawberry', 'მარწყვი', 'Strawberry', 'Клубника', 'webp'),
    item('carrot', 'სტაფილო', 'Carrot', 'Морковь', 'webp'),
    item('bread', 'პური', 'Bread', 'Хлеб', 'webp'),
    item('cake', 'ტორტი', 'Cake', 'Торт', 'webp'),
    // Page 3: drinks and home
    item('milk', 'რძე', 'Milk', 'Молоко', 'webp'),
    item('water', 'წყალი', 'Water', 'Вода', 'webp'),
    item('bed', 'საწოლი', 'Bed', 'Кровать', 'webp'),
    item('house', 'სახლი', 'House', 'Дом', 'webp'),
    // Page 4: toys
    item('ball', 'ბურთი', 'Ball', 'Мяч', 'webp'),
    item('balloon', 'ბუშტი', 'Balloon', 'Шарик', 'webp'),
    item('car', 'მანქანა', 'Car', 'Машина', 'webp'),
    item('book', 'წიგნი', 'Book', 'Книга', 'webp'),
    // Page 5: sky and tree
    item('sun', 'მზე', 'Sun', 'Солнце'),
    item('moon', 'მთვარე', 'Moon', 'Луна'),
    item('star', 'ვარსკვლავი', 'Star', 'Звезда'),
    item('tree', 'ხე', 'Tree', 'Дерево', 'webp'),
    // Page 6: flower and animals
    item('flower', 'ყვავილი', 'Flower', 'Цветок', 'webp'),
    item('fish', 'თევზი', 'Fish', 'Рыба', 'webp'),
    item('cat', 'კატა', 'Cat', 'Кошка', 'webp'),
    item('bird', 'ჩიტი', 'Bird', 'Птица', 'webp'),
  ];
}

{
  const item = inFolder('fruit');
  itemSets.fruit = [
    // Page 1
    item('apple', 'ვაშლი', 'Apple', 'Яблоко', 'webp'),
    item('green-apple', 'მწვანე ვაშლი', 'Green apple', 'Зелёное яблоко', 'webp'),
    item('pear', 'მსხალი', 'Pear', 'Груша', 'webp'),
    item('orange', 'ფორთოხალი', 'Orange', 'Апельсин', 'webp'),
    // Page 2
    item('lemon', 'ლიმონი', 'Lemon', 'Лимон', 'webp'),
    item('banana', 'ბანანი', 'Banana', 'Банан', 'webp'),
    item('watermelon', 'საზამთრო', 'Watermelon', 'Арбуз', 'webp'),
    item('grapes', 'ყურძენი', 'Grapes', 'Виноград', 'webp'),
    // Page 3. The two cherries follow each other across the page break: they
    // are the pair to tell apart, so they belong side by side in the list
    // even where a page cannot hold both.
    item('strawberry', 'მარწყვი', 'Strawberry', 'Клубника', 'webp'),
    item('blueberries', 'მოცვი', 'Blueberries', 'Черника', 'webp'),
    item('melon', 'ნესვი', 'Melon', 'Дыня', 'webp'),
    item('cherries', 'ბალი', 'Sweet cherry', 'Черешня', 'webp'),
    // Page 4
    item('sour-cherry', 'ალუბალი', 'Sour cherry', 'Вишня', 'webp'),
    item('peach', 'ატამი', 'Peach', 'Персик', 'webp'),
    item('mango', 'მანგო', 'Mango', 'Манго', 'webp'),
    item('pineapple', 'ანანასი', 'Pineapple', 'Ананас', 'webp'),
    // Page 5
    item('coconut', 'ქოქოსი', 'Coconut', 'Кокос', 'webp'),
    item('kiwi', 'კივი', 'Kiwi', 'Киви', 'webp'),
    item('avocado', 'ავოკადო', 'Avocado', 'Авокадо', 'webp'),
    item('pomegranate', 'ბროწეული', 'Pomegranate', 'Гранат', 'webp'),
    // Page 6
    item('plum', 'ქლიავი', 'Plum', 'Слива', 'webp'),
    item('fig', 'ლეღვი', 'Fig', 'Инжир', 'webp'),
    item('apricot', 'გარგარი', 'Apricot', 'Абрикос', 'webp'),
    item('quince', 'კომში', 'Quince', 'Айва', 'webp'),
    // Page 7: the two mulberries together.
    item('persimmon', 'კარალიოკი', 'Persimmon', 'Королёк', 'webp'),
    item('mulberry', 'თუთა', 'Mulberry', 'Шелковица', 'webp'),
    item('white-mulberry', 'თეთრი თუთა', 'White mulberry', 'Белая шелковица', 'webp'),
    item('raspberry', 'ჟოლო', 'Raspberry', 'Малина', 'webp'),
  ];
}

{
  const item = inFolder('vegetables');
  itemSets.vegetables = [
    // Page 1
    item('tomato', 'პომიდორი', 'Tomato', 'Помидор', 'webp'),
    item('eggplant', 'ბადრიჯანი', 'Eggplant', 'Баклажан', 'webp'),
    item('potato', 'კარტოფილი', 'Potato', 'Картофель', 'webp'),
    item('carrot', 'სტაფილო', 'Carrot', 'Морковь', 'webp'),
    // Page 2
    item('corn', 'სიმინდი', 'Corn', 'Кукуруза', 'webp'),
    item('hot-pepper', 'წიწაკა', 'Hot pepper', 'Острый перец'),
    item('bell-pepper', 'ბულგარული წიწაკა', 'Bell pepper', 'Болгарский перец', 'webp'),
    item('cucumber', 'კიტრი', 'Cucumber', 'Огурец', 'webp'),
    // Page 3
    item('lettuce', 'სალათის ფურცელი', 'Lettuce leaf', 'Лист салата', 'webp'),
    item('broccoli', 'ბროკოლი', 'Broccoli', 'Брокколи', 'webp'),
    item('garlic', 'ნიორი', 'Garlic', 'Чеснок', 'webp'),
    item('onion', 'ხახვი', 'Onion', 'Лук', 'webp'),
    // Page 4
    item('mushroom', 'სოკო', 'Mushroom', 'Гриб', 'webp'),
    item('peas', 'ბარდა', 'Peas', 'Горох', 'webp'),
    item('beans', 'ლობიო', 'Beans', 'Фасоль', 'webp'),
    item('green-beans', 'მწვანე ლობიო', 'Green beans', 'Стручковая фасоль', 'webp'),
    // Page 5
    item('sweet-potato', 'ბატატი', 'Sweet potato', 'Батат', 'webp'),
    item('olives', 'ზეთისხილი', 'Olives', 'Оливки', 'webp'),
    item('cabbage', 'კომბოსტო', 'Cabbage', 'Капуста', 'webp'),
    item('pumpkin', 'გოგრა', 'Pumpkin', 'Тыква', 'webp'),
    // Page 6
    item('beet', 'ჭარხალი', 'Beet', 'Свёкла', 'webp'),
    item('radish', 'ბოლოკი', 'Radish', 'Редис', 'webp'),
    item('zucchini', 'ყაბაყი', 'Zucchini', 'Кабачок', 'webp'),
    item('cauliflower', 'ყვავილოვანი კომბოსტო', 'Cauliflower', 'Цветная капуста', 'webp'),
  ];
}

{
  const item = inFolder('transport');
  itemSets.transport = [
    // Page 1
    item('car', 'მანქანა', 'Car', 'Машина', 'webp'),
    item('taxi', 'ტაქსი', 'Taxi', 'Такси', 'webp'),
    item('bus', 'ავტობუსი', 'Bus', 'Автобус', 'webp'),
    item('minibus', 'მიკროავტობუსი', 'Minibus', 'Маршрутка', 'webp'),
    // Page 2
    item('trolleybus', 'ტროლეიბუსი', 'Trolleybus', 'Троллейбус', 'webp'),
    item('tram', 'ტრამვაი', 'Tram', 'Трамвай', 'webp'),
    item('train', 'მატარებელი', 'Train', 'Поезд', 'webp'),
    item('metro', 'მეტრო', 'Metro', 'Метро', 'webp'),
    // Page 3
    item('truck', 'სატვირთო მანქანა', 'Truck', 'Грузовик', 'webp'),
    item('tractor', 'ტრაქტორი', 'Tractor', 'Трактор', 'webp'),
    item('motorcycle', 'მოტოციკლი', 'Motorcycle', 'Мотоцикл', 'webp'),
    item('scooter', 'მოპედი', 'Scooter', 'Скутер', 'webp'),
    // Page 4
    item('bicycle', 'ველოსიპედი', 'Bicycle', 'Велосипед', 'webp'),
    item('kick-scooter', 'ფეხის სკუტერი', 'Kick scooter', 'Самокат', 'webp'),
    item('airplane', 'თვითმფრინავი', 'Airplane', 'Самолёт', 'webp'),
    item('helicopter', 'ვერტმფრენი', 'Helicopter', 'Вертолёт', 'webp'),
    // Page 5
    item('rocket', 'რაკეტა', 'Rocket', 'Ракета', 'webp'),
    item('ship', 'გემი', 'Ship', 'Корабль', 'webp'),
    item('sailboat', 'იალქნიანი ნავი', 'Sailboat', 'Парусник', 'webp'),
    item('speedboat', 'კატარღა', 'Speedboat', 'Катер', 'webp'),
    // Page 6
    item('ambulance', 'სასწრაფო დახმარება', 'Ambulance', 'Скорая помощь', 'webp'),
    item('fire-engine', 'სახანძრო მანქანა', 'Fire engine', 'Пожарная машина', 'webp'),
    item('police-car', 'პოლიციის მანქანა', 'Police car', 'Полицейская машина', 'webp'),
    item('cable-car', 'საბაგირო', 'Cable car', 'Канатная дорога', 'webp'),
  ];
}

{
  const item = inFolder('clothes');
  itemSets.clothes = [
    // Page 1
    item('t-shirt', 'მაისური', 'T-shirt', 'Футболка', 'webp'),
    item('blouse', 'ბლუზა', 'Blouse', 'Блузка', 'webp'),
    item('trousers', 'შარვალი', 'Trousers', 'Брюки', 'webp'),
    item('shorts', 'შორტები', 'Shorts', 'Шорты', 'webp'),
    // Page 2
    item('dress', 'კაბა', 'Dress', 'Платье', 'webp'),
    item('coat', 'პალტო', 'Coat', 'Пальто', 'webp'),
    item('scarf', 'შარფი', 'Scarf', 'Шарф', 'webp'),
    item('gloves', 'ხელთათმანები', 'Gloves', 'Перчатки', 'webp'),
    // Page 3
    item('socks', 'წინდები', 'Socks', 'Носки', 'webp'),
    item('necktie', 'ჰალსტუხი', 'Necktie', 'Галстук'),
    item('boots', 'ჩექმები', 'Boots', 'Сапоги'),
    item('sneakers', 'ბოტასები', 'Sneakers', 'Кроссовки'),
    // Page 4
    item('shoes', 'ფეხსაცმელი', 'Shoes', 'Туфли'),
    item('high-heels', 'ქუსლიანი ფეხსაცმელი', 'High heels', 'Туфли на каблуке'),
    item('sandals', 'სანდლები', 'Sandals', 'Сандалии'),
    item('hiking-boots', 'სალაშქრო ფეხსაცმელი', 'Hiking boots', 'Ботинки'),
    // Page 5
    item('hat', 'ქუდი', 'Hat', 'Шляпа'),
    item('cap', 'კეპი', 'Cap', 'Кепка'),
    item('sun-hat', 'მზის ქუდი', 'Sun hat', 'Шляпка'),
    item('glasses', 'სათვალე', 'Glasses', 'Очки'),
    // Page 6
    item('sunglasses', 'მზის სათვალე', 'Sunglasses', 'Солнечные очки'),
    item('backpack', 'ზურგჩანთა', 'Backpack', 'Рюкзак', 'webp'),
    item('handbag', 'ჩანთა', 'Handbag', 'Сумка'),
    item('umbrella', 'ქოლგა', 'Umbrella', 'Зонт'),
  ];
}

{
  const item = inFolder('animals');
  itemSets.animals = [
    // Page 1
    item('dog', 'ძაღლი', 'Dog', 'Собака', 'webp'),
    item('cat', 'კატა', 'Cat', 'Кошка', 'webp'),
    item('horse', 'ცხენი', 'Horse', 'Лошадь', 'webp'),
    item('cow', 'ძროხა', 'Cow', 'Корова', 'webp'),
    // Page 2
    item('pig', 'ღორი', 'Pig', 'Свинья', 'webp'),
    item('sheep', 'ცხვარი', 'Sheep', 'Овца', 'webp'),
    item('goat', 'თხა', 'Goat', 'Коза', 'webp'),
    item('rabbit', 'კურდღელი', 'Rabbit', 'Кролик', 'webp'),
    // Page 3
    item('mouse', 'თაგვი', 'Mouse', 'Мышь', 'webp'),
    item('hedgehog', 'ზღარბი', 'Hedgehog', 'Ёж', 'webp'),
    item('squirrel', 'ციყვი', 'Squirrel', 'Белка', 'webp'),
    item('fox', 'მელა', 'Fox', 'Лиса', 'webp'),
    // Page 4
    item('wolf', 'მგელი', 'Wolf', 'Волк', 'webp'),
    item('bear', 'დათვი', 'Bear', 'Медведь', 'webp'),
    item('lion', 'ლომი', 'Lion', 'Лев', 'webp'),
    item('tiger', 'ვეფხვი', 'Tiger', 'Тигр', 'webp'),
    // Page 5
    item('elephant', 'სპილო', 'Elephant', 'Слон', 'webp'),
    item('giraffe', 'ჟირაფი', 'Giraffe', 'Жираф', 'webp'),
    item('zebra', 'ზებრა', 'Zebra', 'Зебра', 'webp'),
    item('monkey', 'მაიმუნი', 'Monkey', 'Обезьяна', 'webp'),
    // Page 6
    item('camel', 'აქლემი', 'Camel', 'Верблюд', 'webp'),
    item('deer', 'ირემი', 'Deer', 'Олень', 'webp'),
    item('frog', 'ბაყაყი', 'Frog', 'Лягушка', 'webp'),
    item('turtle', 'კუ', 'Turtle', 'Черепаха', 'webp'),
  ];
}

{
  const item = inFolder('birds');
  itemSets.birds = [
    // Page 1
    item('sparrow', 'ბეღურა', 'Sparrow', 'Воробей', 'webp'),
    item('dove', 'მტრედი', 'Dove', 'Голубь', 'webp'),
    item('eagle', 'არწივი', 'Eagle', 'Орёл', 'webp'),
    item('duck', 'იხვი', 'Duck', 'Утка', 'webp'),
    // Page 2
    item('swan', 'გედი', 'Swan', 'Лебедь', 'webp'),
    item('owl', 'ბუ', 'Owl', 'Сова', 'webp'),
    item('flamingo', 'ფლამინგო', 'Flamingo', 'Фламинго', 'webp'),
    item('peacock', 'ფარშევანგი', 'Peacock', 'Павлин', 'webp'),
    // Page 3
    item('parrot', 'თუთიყუში', 'Parrot', 'Попугай', 'webp'),
    item('penguin', 'პინგვინი', 'Penguin', 'Пингвин', 'webp'),
    item('chicken', 'ქათამი', 'Chicken', 'Курица', 'webp'),
    item('rooster', 'მამალი', 'Rooster', 'Петух', 'webp'),
    // Page 4
    item('chick', 'წიწილა', 'Chick', 'Цыплёнок', 'webp'),
    item('turkey', 'ინდაური', 'Turkey', 'Индюк', 'webp'),
    item('goose', 'ბატი', 'Goose', 'Гусь', 'webp'),
    item('crow', 'ყვავი', 'Crow', 'Ворона', 'webp'),
    // Page 5
    item('stork', 'ყარყატი', 'Stork', 'Аист', 'webp'),
    item('seagull', 'თოლია', 'Seagull', 'Чайка', 'webp'),
    item('woodpecker', 'კოდალა', 'Woodpecker', 'Дятел', 'webp'),
    item('hummingbird', 'კოლიბრი', 'Hummingbird', 'Колибри', 'webp'),
    // Page 6
    item('ostrich', 'სირაქლემა', 'Ostrich', 'Страус', 'webp'),
    item('magpie', 'კაჭკაჭი', 'Magpie', 'Сорока', 'webp'),
    item('swallow', 'მერცხალი', 'Swallow', 'Ласточка', 'webp'),
    item('heron', 'ყანჩა', 'Heron', 'Цапля', 'webp'),
  ];
}

{
  // Wishes: the child points at what they want. Placeholder pictures until
  // the owner's photos arrive (play is the Mixed game icon, drink and read
  // is the Mixed set's book).
  const item = inFolder('wish');
  itemSets.wish = [
    item('meal', 'საჭმელი', 'Meal', 'Еда', 'webp'),
    item('drink', 'წყლის დალევა', 'Drink water', 'Пить воду', 'webp'),
    item('toilet', 'ტუალეტი', 'Toilet', 'Туалет', 'webp'),
    item('outside', 'გასეირნება', 'Go outside', 'Гулять', 'webp'),
    item('cartoon', 'მულტფილმი', 'Cartoon', 'Мультик', 'webp'),
    item('music', 'მუსიკა', 'Music', 'Музыка', 'webp'),
    item('dance', 'ცეკვა', 'Dancing', 'Танцы', 'webp'),
    item('play', 'თამაში', 'Play', 'Играть', 'webp'),
    item('read', 'წიგნის კითხვა', 'Read a book', 'Читать книгу', 'webp'),
    item('video-call', 'ვიდეოზარი', 'Video call', 'Видеозвонок'),
  ];
}

/**
 * An item's label in `lang`, falling back to English, then to its id.
 * @param {Item} item
 * @param {string} lang
 */
export function labelFor(item, lang) {
  return item.label[lang] ?? item.label.en ?? item.id;
}

/**
 * An item's recorded clip in `lang`, if it has one: its own `audio`, or, when
 * a recorded voice is chosen, the clip of its label in that voice
 * (js/clips.js, made with `npm run record`).
 * @param {Item} item
 * @param {string} lang
 * @param {string} [voice]  a recorded voice name, e.g. 'female'
 */
export function clipFor(item, lang, voice) {
  return item.audio?.[lang] ?? clipForText(labelFor(item, lang), lang, voice);
}

/**
 * The recorded clip of any text (a label, or a phrase such as "Well done!").
 * @param {string} text
 * @param {string} lang
 * @param {string} [voice]  a recorded voice name, e.g. 'female'
 * @returns {string | undefined}
 */
export function clipForText(text, lang, voice) {
  return voice ? clips[lang]?.[voice]?.[text] : undefined;
}
