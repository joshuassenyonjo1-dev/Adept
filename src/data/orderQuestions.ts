import { Category, Difficulty, TriviaQuestion } from '../types';

export interface OrderSequenceEntry {
  id: string;
  title: string;
  orderedItems: [string, string, string];
  category: Category;
  difficulty: Difficulty;
  verse: string;
}

export const ORDER_SEQUENCES: OrderSequenceEntry[] = [
  {
    id: 'ord-1',
    title: 'Creation',
    orderedItems: ['Light created', 'Sun, moon, and stars created', 'Adam formed from dust'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 1-2',
  },
  {
    id: 'ord-2',
    title: 'Early Genesis',
    orderedItems: ['Cain and Abel born', 'Noah builds the ark', 'The Tower of Babel'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 4-11',
  },
  {
    id: 'ord-3',
    title: "Noah's Flood",
    orderedItems: ['Rain falls for 40 days and 40 nights', 'A dove returns with an olive leaf', 'God sets a rainbow in the clouds'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 7-9',
  },
  {
    id: 'ord-4',
    title: 'The Patriarchs',
    orderedItems: ['Abraham', 'Isaac', 'Jacob'],
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 12-25',
  },
  {
    id: 'ord-5',
    title: "Jacob's Life",
    orderedItems: ["Buys Esau's birthright", 'Dreams of a ladder to heaven', 'Wrestles and is renamed Israel'],
    category: 'Old Testament',
    difficulty: 'medium',
    verse: 'Genesis 25-32',
  },
  {
    id: 'ord-6',
    title: "Joseph's Journey",
    orderedItems: ['Sold into slavery', 'Thrown into prison', 'Made ruler over Egypt'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 37-41',
  },
  {
    id: 'ord-7',
    title: 'Life of Moses',
    orderedItems: ['Placed in a basket on the Nile', 'Meets God at the burning bush', 'Parts the Red Sea'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 2-14',
  },
  {
    id: 'ord-8',
    title: 'The Ten Plagues',
    orderedItems: ['Nile turns to blood', 'Plague of darkness', 'Death of the firstborn'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 7-12',
  },
  {
    id: 'ord-9',
    title: 'The Exodus',
    orderedItems: ['Ten plagues hit Egypt', 'Israel crosses the Red Sea', 'Ten Commandments given on Mount Sinai'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 7-20',
  },
  {
    id: 'ord-10',
    title: 'Wilderness to Canaan',
    orderedItems: ['Manna falls from heaven', 'Twelve spies sent into Canaan', 'Walls of Jericho fall'],
    category: 'Old Testament',
    difficulty: 'medium',
    verse: 'Exodus 16 - Joshua 6',
  },
  {
    id: 'ord-11',
    title: 'Conquest and Judges',
    orderedItems: ['Joshua leads Israel into Canaan', 'Gideon defeats Midian with 300 men', 'Samson brings down the Philistine temple'],
    category: 'Old Testament',
    difficulty: 'medium',
    verse: 'Joshua 3 - Judges 16',
  },
  {
    id: 'ord-12',
    title: 'Book of Ruth',
    orderedItems: ['Naomi moves to Moab', "Ruth gleans in Boaz's field", 'Boaz marries Ruth'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Ruth 1-4',
  },
  {
    id: 'ord-13',
    title: 'Rise of the Kings',
    orderedItems: ["Samuel hears God's voice as a boy", 'Saul is anointed first king', 'David defeats Goliath'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: '1 Samuel 3-17',
  },
  {
    id: 'ord-14',
    title: 'United Monarchy',
    orderedItems: ['King Saul', 'King David', 'King Solomon'],
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '1 Samuel 10 - 1 Kings 2',
  },
  {
    id: 'ord-15',
    title: 'Life of David',
    orderedItems: ['Anointed by Samuel', 'Kills Goliath', 'Becomes king in Jerusalem'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: '1 Samuel 16 - 2 Samuel 5',
  },
  {
    id: 'ord-16',
    title: "Solomon's Reign",
    orderedItems: ['Asks God for wisdom', 'Builds the Temple in Jerusalem', 'Visited by the Queen of Sheba'],
    category: 'Old Testament',
    difficulty: 'medium',
    verse: '1 Kings 3-10',
  },
  {
    id: 'ord-17',
    title: 'Elijah and Elisha',
    orderedItems: ["Elijah challenges Baal's prophets on Mount Carmel", 'Elijah taken up in a whirlwind', 'Elisha heals Naaman of leprosy'],
    category: 'Prophets',
    difficulty: 'medium',
    verse: '1 Kings 18 - 2 Kings 5',
  },
  {
    id: 'ord-18',
    title: "Jonah's Story",
    orderedItems: ['Flees on a ship to Tarshish', 'Swallowed by a great fish', 'Preaches to Nineveh'],
    category: 'Prophets',
    difficulty: 'easy',
    verse: 'Jonah 1-3',
  },
  {
    id: 'ord-19',
    title: 'Babylonian Exile',
    orderedItems: ['Jerusalem falls to Babylon', "Daniel thrown into the lions' den", "Nehemiah rebuilds Jerusalem's walls"],
    category: 'Old Testament',
    difficulty: 'medium',
    verse: '2 Kings 25 - Nehemiah 6',
  },
  {
    id: 'ord-20',
    title: 'Book of Daniel',
    orderedItems: ['Shadrach, Meshach, and Abednego in the fiery furnace', 'Handwriting on the wall', "Daniel in the lions' den"],
    category: 'Prophets',
    difficulty: 'medium',
    verse: 'Daniel 3-6',
  },
  {
    id: 'ord-21',
    title: 'Book of Esther',
    orderedItems: ['Esther becomes queen', 'Mordecai uncovers an assassination plot', "Haman's decree is overturned"],
    category: 'Old Testament',
    difficulty: 'medium',
    verse: 'Esther 2-8',
  },
  {
    id: 'ord-22',
    title: 'Birth of Jesus',
    orderedItems: ['Angel Gabriel visits Mary', 'Jesus is born in Bethlehem', 'Wise men bring gifts from the East'],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 1-2, Matthew 2',
  },
  {
    id: 'ord-23',
    title: "Jesus' Early Ministry",
    orderedItems: ['Baptized in the Jordan River', 'Tempted in the wilderness for 40 days', 'Turns water into wine at Cana'],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 3-4, John 2',
  },
  {
    id: 'ord-24',
    title: "Jesus' Miracles",
    orderedItems: ['Turns water into wine', 'Feeds the 5,000', 'Raises Lazarus from the dead'],
    category: 'Miracles',
    difficulty: 'medium',
    verse: 'John 2, 6, 11',
  },
  {
    id: 'ord-25',
    title: 'The Disciples',
    orderedItems: ['Jesus calls Peter and Andrew', 'Jesus sends out the twelve', "Jesus washes the disciples' feet"],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 4, 10, John 13',
  },
  {
    id: 'ord-26',
    title: 'Parable of the Prodigal Son',
    orderedItems: ['Younger son asks for his inheritance', 'Feeds pigs in a distant country', 'Welcomed home by his father'],
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Luke 15:11-24',
  },
  {
    id: 'ord-27',
    title: 'Holy Week',
    orderedItems: ['Triumphal entry into Jerusalem', 'The Last Supper', 'Prayer in the Garden of Gethsemane'],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 21, 26',
  },
  {
    id: 'ord-28',
    title: 'The Crucifixion',
    orderedItems: ['Judas betrays Jesus', 'Peter denies Jesus three times', 'Jesus is crucified at Golgotha'],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 26-27',
  },
  {
    id: 'ord-29',
    title: 'Resurrection to Ascension',
    orderedItems: ['Stone rolled away from the tomb', 'Road to Emmaus', 'Jesus ascends into heaven'],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 24, Acts 1',
  },
  {
    id: 'ord-30',
    title: 'Birth of the Church',
    orderedItems: ['Jesus ascends into heaven', 'Holy Spirit arrives at Pentecost', 'Stephen becomes the first martyr'],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 1, 2, 7',
  },
  {
    id: 'ord-31',
    title: 'Conversion of Paul',
    orderedItems: ["Saul approves Stephen's stoning", 'Blinded on the road to Damascus', 'Baptized by Ananias'],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 7-9',
  },
  {
    id: 'ord-32',
    title: "Paul's Ministry",
    orderedItems: ['Sings in a Philippian prison', 'Shipwrecked on Malta', 'Arrives in Rome'],
    category: 'New Testament',
    difficulty: 'medium',
    verse: 'Acts 16, 28',
  },
  {
    id: 'ord-33',
    title: 'Book Order (Torah)',
    orderedItems: ['Genesis', 'Exodus', 'Leviticus'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Books 1-3',
  },
  {
    id: 'ord-34',
    title: 'Book Order (Law and History)',
    orderedItems: ['Numbers', 'Deuteronomy', 'Joshua'],
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Books 4-6',
  },
  {
    id: 'ord-35',
    title: 'Book Order (Wisdom)',
    orderedItems: ['Job', 'Psalms', 'Proverbs'],
    category: 'Wisdom & Psalms',
    difficulty: 'easy',
    verse: 'Books 18-20',
  },
  {
    id: 'ord-36',
    title: 'Book Order (Major Prophets)',
    orderedItems: ['Isaiah', 'Jeremiah', 'Ezekiel'],
    category: 'Prophets',
    difficulty: 'medium',
    verse: 'Books 23, 24, 26',
  },
  {
    id: 'ord-37',
    title: 'Book Order (Gospels)',
    orderedItems: ['Matthew', 'Mark', 'Luke'],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Books 40-42',
  },
  {
    id: 'ord-38',
    title: 'Book Order (Early New Testament)',
    orderedItems: ['John', 'Acts', 'Romans'],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Books 43-45',
  },
  {
    id: 'ord-39',
    title: "Book Order (Paul's Letters)",
    orderedItems: ['Galatians', 'Ephesians', 'Philippians'],
    category: 'New Testament',
    difficulty: 'medium',
    verse: 'Books 48-50',
  },
  {
    id: 'ord-40',
    title: 'Book Order (Final Books)',
    orderedItems: ['1 Peter', 'Jude', 'Revelation'],
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Books 60, 65, 66',
  },
];

// All 5 non-trivial permutations so the 3 items are always genuinely jumbled (never already 123)
const JUMBLED_PERMUTATIONS: [number, number, number][] = [
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];

export function buildOrderQuestion(entry: OrderSequenceEntry): TriviaQuestion {
  const perm = JUMBLED_PERMUTATIONS[Math.floor(Math.random() * JUMBLED_PERMUTATIONS.length)];

  // Screen slot 1 shows orderedItems[perm[0]], slot 2 shows orderedItems[perm[1]], slot 3 shows orderedItems[perm[2]]
  const jumbledItems: [string, string, string] = [
    entry.orderedItems[perm[0]],
    entry.orderedItems[perm[1]],
    entry.orderedItems[perm[2]],
  ];

  // For true chronological order (index 0, then 1, then 2), find which 1-based screen slot each sits in
  const firstSlot = perm.indexOf(0) + 1;
  const secondSlot = perm.indexOf(1) + 1;
  const thirdSlot = perm.indexOf(2) + 1;
  const answerCode = `${firstSlot}${secondSlot}${thirdSlot}`;

  return {
    id: entry.id,
    question: entry.title,
    orderItems: jumbledItems,
    acceptedAnswers: [answerCode],
    displayAnswer: answerCode,
    category: entry.category,
    difficulty: entry.difficulty,
    verse: entry.verse,
    explanation: `${entry.orderedItems[0]} -> ${entry.orderedItems[1]} -> ${entry.orderedItems[2]}`,
    mode: 'ORDER',
  };
}
