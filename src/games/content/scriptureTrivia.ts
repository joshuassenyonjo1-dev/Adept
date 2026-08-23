import type { Difficulty } from "@/lib/difficulty";
import { TRIVIA_HARD } from "./triviaHard";

export type TriviaItem = {
  id: string;
  question: string;
  answer: string;
  accepted: string[];
  category: string;
  difficulty: Difficulty | string;
  verse?: string;
  explanation?: string;
  choices: string[];
};

type LegacyQ = {
  id: string;
  question: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  category: string;
  difficulty: string;
  verse?: string;
  explanation?: string;
};

const P1: LegacyQ[] = [
  {
    id: 'bq-1',
    question: 'What is the first book of the Bible?',
    acceptedAnswers: ['genesis', 'the book of genesis'],
    displayAnswer: 'Genesis',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 1:1',
    explanation: 'Genesis begins with the creation of the heavens and the earth.'
  },
  {
    id: 'bq-2',
    question: 'What is the last book of the Bible?',
    acceptedAnswers: ['revelation', 'revelations', 'the book of revelation', 'apocalypse'],
    displayAnswer: 'Revelation',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Revelation 22:21',
    explanation: 'The Book of Revelation was written by John on the island of Patmos.'
  },
  {
    id: 'bq-3',
    question: 'How many days did it take God to create the world?',
    acceptedAnswers: ['six', '6', '6 days', 'six days'],
    displayAnswer: 'Six',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 1:31',
    explanation: 'God created the heavens and the earth in six days and rested on the seventh.'
  },
  {
    id: 'bq-4',
    question: 'Who was the first man?',
    acceptedAnswers: ['adam'],
    displayAnswer: 'Adam',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 2:7',
    explanation: 'The LORD God formed man from the dust of the ground.'
  },
  {
    id: 'bq-5',
    question: 'Who was the first woman?',
    acceptedAnswers: ['eve'],
    displayAnswer: 'Eve',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 3:20',
    explanation: 'Adam named his wife Eve because she would become the mother of all the living.'
  },
  {
    id: 'bq-6',
    question: 'What garden did Adam and Eve live in?',
    acceptedAnswers: ['eden', 'garden of eden'],
    displayAnswer: 'Eden',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 2:8',
    explanation: 'The LORD God had planted a garden in the east, in Eden.'
  },
  {
    id: 'bq-7',
    question: 'What did God use to create Eve?',
    acceptedAnswers: ['adams rib', 'adam rib', 'rib', 'a rib', 'rib of adam', 'his rib'],
    displayAnswer: "Adam's rib",
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 2:21-22',
    explanation: 'The LORD God took one of the man’s ribs and made a woman from it.'
  },
  {
    id: 'bq-8',
    question: 'Who built the ark?',
    acceptedAnswers: ['noah'],
    displayAnswer: 'Noah',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 6:14',
    explanation: 'God instructed Noah to build an ark of gopher wood.'
  },
  {
    id: 'bq-9',
    question: 'How many of each animal did Noah bring on the ark?',
    acceptedAnswers: ['two', '2', 'a pair', 'two of each', 'pair'],
    displayAnswer: 'Two',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 6:19',
    explanation: 'You are to bring into the ark two of all living creatures, male and female.'
  },
  {
    id: 'bq-10',
    question: 'How many days and nights did it rain during the flood?',
    acceptedAnswers: ['40', 'forty', '40 days', 'forty days', '40 days and 40 nights'],
    displayAnswer: '40',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 7:12',
    explanation: 'Rain fell on the earth forty days and forty nights.'
  },
  {
    id: 'bq-11',
    question: "What was the sign of God's promise not to flood the earth again?",
    acceptedAnswers: ['rainbow', 'a rainbow', 'bow in the cloud', 'the rainbow'],
    displayAnswer: 'A rainbow',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 9:13',
    explanation: 'I have set my rainbow in the clouds, and it will be the sign of the covenant between me and the earth.'
  },
  {
    id: 'bq-12',
    question: "Who was Abraham's wife?",
    acceptedAnswers: ['sarah', 'sarai'],
    displayAnswer: 'Sarah',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 17:15',
    explanation: 'God said to Abraham, "As for Sarai your wife, you are to call her Sarah."'
  },
  {
    id: 'bq-13',
    question: "What was the name of Abraham and Sarah's son?",
    acceptedAnswers: ['isaac'],
    displayAnswer: 'Isaac',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 21:3',
    explanation: 'Abraham gave the name Isaac to the son Sarah bore him.'
  },
  {
    id: 'bq-14',
    question: 'Who was swallowed by a great fish?',
    acceptedAnswers: ['jonah'],
    displayAnswer: 'Jonah',
    category: 'Prophets',
    difficulty: 'easy',
    verse: 'Jonah 1:17',
    explanation: 'Now the LORD provided a huge fish to swallow Jonah.'
  },
  {
    id: 'bq-15',
    question: 'Who killed the giant Goliath?',
    acceptedAnswers: ['david', 'king david'],
    displayAnswer: 'David',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '1 Samuel 17:50',
    explanation: 'David triumphed over the Philistine with a sling and a stone.'
  },
  {
    id: 'bq-16',
    question: 'What weapon did David use to kill Goliath?',
    acceptedAnswers: ['sling and a stone', 'a sling and a stone', 'sling and stone', 'sling', 'slingshot', 'sling and stones', 'stone and sling'],
    displayAnswer: 'A sling and a stone',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: '1 Samuel 17:40-50',
    explanation: 'David reached into his bag and taking out a stone, he slung it and struck the Philistine on the forehead.'
  },
  {
    id: 'bq-17',
    question: 'Who received the Ten Commandments from God?',
    acceptedAnswers: ['moses'],
    displayAnswer: 'Moses',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Exodus 20:1-17',
    explanation: 'God spoke all these words to Moses atop Mount Sinai.'
  },
  {
    id: 'bq-18',
    question: 'Where did Moses receive the Ten Commandments?',
    acceptedAnswers: ['mount sinai', 'mt sinai', 'sinai', 'mountain of god', 'horeb'],
    displayAnswer: 'Mount Sinai',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 19:20',
    explanation: 'The LORD descended to the top of Mount Sinai and called Moses up.'
  },
  {
    id: 'bq-19',
    question: 'What sea did Moses part to escape the Egyptians?',
    acceptedAnswers: ['red sea', 'the red sea', 'sea of reeds'],
    displayAnswer: 'The Red Sea',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Exodus 14:21',
    explanation: 'Moses stretched out his hand over the sea, and the LORD drove the sea back.'
  },
  {
    id: 'bq-20',
    question: "What was the name of Jesus' earthly mother?",
    acceptedAnswers: ['mary', 'virgin mary'],
    displayAnswer: 'Mary',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 1:27',
    explanation: 'The virgin’s name was Mary.'
  },
  {
    id: 'bq-21',
    question: "Who was Jesus' earthly father?",
    acceptedAnswers: ['joseph', 'saint joseph'],
    displayAnswer: 'Joseph',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 1:16',
    explanation: 'Joseph, the husband of Mary, and of Mary was born Jesus who is called the Messiah.'
  },
  {
    id: 'bq-22',
    question: 'Where was Jesus born?',
    acceptedAnswers: ['bethlehem', 'city of david'],
    displayAnswer: 'Bethlehem',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 2:4-7',
    explanation: 'Joseph went up from Nazareth to Bethlehem where Jesus was born in a manger.'
  },
  {
    id: 'bq-23',
    question: 'In what town did Jesus grow up?',
    acceptedAnswers: ['nazareth'],
    displayAnswer: 'Nazareth',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 2:23',
    explanation: 'And he went and lived in a town called Nazareth.'
  },
  {
    id: 'bq-24',
    question: "What was Jesus' profession before his ministry?",
    acceptedAnswers: ['carpenter', 'carpentry'],
    displayAnswer: 'Carpenter',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Mark 6:3',
    explanation: 'Isn’t this the carpenter? Isn’t this Mary’s son and the brother of James, Joseph, Judas and Simon?'
  },
  {
    id: 'bq-25',
    question: 'How many disciples did Jesus have?',
    acceptedAnswers: ['12', 'twelve', '12 disciples', 'twelve disciples', '12 apostles'],
    displayAnswer: '12',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 10:1',
    explanation: 'Jesus called his twelve disciples to him and gave them authority.'
  },
  {
    id: 'bq-26',
    question: 'Who betrayed Jesus?',
    acceptedAnswers: ['judas', 'judas iscariot'],
    displayAnswer: 'Judas Iscariot',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 26:14-16',
    explanation: 'One of the Twelve, the one called Judas Iscariot, went to the chief priests.'
  },
  {
    id: 'bq-27',
    question: 'For how much did Judas betray Jesus?',
    acceptedAnswers: ['30 pieces of silver', 'thirty pieces of silver', '30 silver coins', '30 pieces', 'thirty pieces', '30 shekels of silver'],
    displayAnswer: '30 pieces of silver',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 26:15',
    explanation: 'They counted out for him thirty pieces of silver.'
  },
  {
    id: 'bq-28',
    question: 'What did Jesus ride into Jerusalem?',
    acceptedAnswers: ['a donkey', 'donkey', 'colt', 'a colt', 'young donkey', 'an ass'],
    displayAnswer: 'A donkey',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 21:7',
    explanation: 'They brought the donkey and the colt and placed their cloaks on them for Jesus to sit on.'
  },
  {
    id: 'bq-29',
    question: 'Who baptised Jesus?',
    acceptedAnswers: ['john the baptist', 'john baptist', 'st john the baptist'],
    displayAnswer: 'John the Baptist',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 3:13',
    explanation: 'Then Jesus came from Galilee to the Jordan to be baptized by John.'
  },
  {
    id: 'bq-30',
    question: 'In what river was Jesus baptised?',
    acceptedAnswers: ['jordan', 'the jordan', 'the river jordan', 'river jordan', 'jordan river'],
    displayAnswer: 'The River Jordan',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Mark 1:9',
    explanation: 'Jesus came from Nazareth in Galilee and was baptized by John in the Jordan.'
  },
  {
    id: 'bq-31',
    question: 'How did Jesus die?',
    acceptedAnswers: ['crucifixion', 'crucified', 'on the cross', 'on a cross', 'by crucifixion'],
    displayAnswer: 'Crucifixion',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 23:33',
    explanation: 'When they came to the place called the Skull, they crucified him there.'
  },
  {
    id: 'bq-32',
    question: 'How many days was Jesus in the tomb before he rose?',
    acceptedAnswers: ['three', '3', 'three days', '3 days', 'third day'],
    displayAnswer: 'Three',
    category: 'New Testament',
    difficulty: 'easy',
    verse: '1 Corinthians 15:4',
    explanation: 'He was raised on the third day according to the Scriptures.'
  },
  {
    id: 'bq-33',
    question: 'Who was the first person to see the risen Jesus?',
    acceptedAnswers: ['mary magdalene', 'mary magdalen'],
    displayAnswer: 'Mary Magdalene',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Mark 16:9',
    explanation: 'When Jesus rose early on the first day of the week, he appeared first to Mary Magdalene.'
  },
  {
    id: 'bq-34',
    question: 'What are the four Gospels?',
    acceptedAnswers: ['matthew mark luke and john', 'matthew mark luke john', 'matthew, mark, luke, and john', 'matthew, mark, luke, john'],
    displayAnswer: 'Matthew, Mark, Luke, and John',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'The Four Gospels',
    explanation: 'The four New Testament Gospels proclaim the life, ministry, death, and resurrection of Jesus.'
  },
  {
    id: 'bq-35',
    question: 'What does the word "Gospel" mean?',
    acceptedAnswers: ['good news', 'the good news', 'good message', 'glad tidings'],
    displayAnswer: 'Good news',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Mark 1:1',
    explanation: 'Gospel comes from the Old English gōdspel, translating the Greek euangelion meaning good news.'
  },
  {
    id: 'bq-36',
    question: 'Who wrote most of the Psalms?',
    acceptedAnswers: ['david', 'king david'],
    displayAnswer: 'David',
    category: 'Wisdom & Psalms',
    difficulty: 'easy',
    verse: 'Book of Psalms',
    explanation: 'King David is credited with authoring at least 73 of the 150 Psalms.'
  },
  {
    id: 'bq-37',
    question: 'Who was known for his great wisdom?',
    acceptedAnswers: ['solomon', 'king solomon'],
    displayAnswer: 'Solomon',
    category: 'Wisdom & Psalms',
    difficulty: 'easy',
    verse: '1 Kings 4:29',
    explanation: 'God gave Solomon wisdom and very great insight, and a breadth of understanding as measureless as the sand.'
  },
  {
    id: 'bq-38',
    question: 'What did Jesus turn into wine at the wedding in Cana?',
    acceptedAnswers: ['water', 'plain water'],
    displayAnswer: 'Water',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'John 2:1-11',
    explanation: 'Jesus turned six stone water jars of water into the finest wine.'
  },
  {
    id: 'bq-39',
    question: 'How many loaves and fishes did Jesus use to feed the 5,000?',
    acceptedAnswers: ['five loaves and two fishes', '5 loaves and 2 fish', '5 loaves and 2 fishes', 'five loaves and two fish', '5 loaves 2 fish'],
    displayAnswer: 'Five loaves and two fishes',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Matthew 14:17-21',
    explanation: 'Taking the five loaves and the two fish and looking up to heaven, he gave thanks and broke the loaves.'
  },
  {
    id: 'bq-40',
    question: 'Who walked on water with Jesus?',
    acceptedAnswers: ['peter', 'simon peter', 'saint peter'],
    displayAnswer: 'Peter',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Matthew 14:29',
    explanation: 'Then Peter got down out of the boat, walked on the water and came toward Jesus.'
  },
  {
    id: 'bq-41',
    question: 'Who denied Jesus three times?',
    acceptedAnswers: ['peter', 'simon peter'],
    displayAnswer: 'Peter',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 22:61',
    explanation: 'Before the rooster crows today, you will disown me three times.'
  },
  {
    id: 'bq-42',
    question: 'What animal tempted Eve in the garden?',
    acceptedAnswers: ['a serpent', 'serpent', 'snake', 'a snake'],
    displayAnswer: 'A serpent',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 3:1-4',
    explanation: 'Now the serpent was more crafty than any of the wild animals the LORD God had made.'
  },
  {
    id: 'bq-43',
    question: "Who was cast into the lions' den?",
    acceptedAnswers: ['daniel', 'prophet daniel'],
    displayAnswer: 'Daniel',
    category: 'Prophets',
    difficulty: 'easy',
    verse: 'Daniel 6:16',
    explanation: 'So the king gave the order, and they brought Daniel and threw him into the lions’ den.'
  },
  {
    id: 'bq-44',
    question: 'Who was the boy with the coat of many colours?',
    acceptedAnswers: ['joseph'],
    displayAnswer: 'Joseph',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 37:3',
    explanation: 'Now Israel loved Joseph more than any of his other sons, and he made an ornate robe for him.'
  },
  {
    id: 'bq-45',
    question: 'Who sold Joseph into slavery?',
    acceptedAnswers: ['his brothers', 'brothers', 'his 10 brothers', 'josephs brothers'],
    displayAnswer: 'His brothers',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 37:28',
    explanation: 'His brothers pulled Joseph up out of the cistern and sold him for twenty shekels of silver.'
  },
  {
    id: 'bq-46',
    question: 'What did God speak to Moses through in the desert?',
    acceptedAnswers: ['a burning bush', 'burning bush', 'the burning bush', 'bush'],
    displayAnswer: 'A burning bush',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Exodus 3:2',
    explanation: 'There the angel of the LORD appeared to him in flames of fire from within a bush.'
  },
  {
    id: 'bq-47',
    question: 'What did the Israelites eat in the wilderness?',
    acceptedAnswers: ['manna', 'manna and quail', 'manna from heaven'],
    displayAnswer: 'Manna',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Exodus 16:31',
    explanation: 'The people of Israel called the bread manna. It was white like coriander seed and tasted like wafers made with honey.'
  },
  {
    id: 'bq-48',
    question: "What city's walls fell after the Israelites marched around them?",
    acceptedAnswers: ['jericho', 'city of jericho'],
    displayAnswer: 'Jericho',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Joshua 6:20',
    explanation: 'When the trumpets sounded, the army shouted, and the wall collapsed.'
  },
  {
    id: 'bq-49',
    question: 'Who was the strongest man in the Bible?',
    acceptedAnswers: ['samson'],
    displayAnswer: 'Samson',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Judges 14-16',
    explanation: 'Samson was granted supernatural strength by the Spirit of the LORD.'
  },
  {
    id: 'bq-50',
    question: 'What gave Samson his strength?',
    acceptedAnswers: ['his long hair', 'his hair', 'hair', 'long hair', 'the spirit of the lord'],
    displayAnswer: 'His long hair',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Judges 16:17',
    explanation: 'No razor has ever been used on my head, because I have been a Nazirite dedicated to God from my mother’s womb.'
  }
];

const P2: LegacyQ[] = [
  {
    id: 'bq-51',
    question: 'What did David work as before becoming king?',
    acceptedAnswers: ['a shepherd', 'shepherd', 'shepherd boy'],
    displayAnswer: 'A shepherd',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '1 Samuel 16:11',
    explanation: 'David was tending the sheep in the pastures before Samuel anointed him.'
  },
  {
    id: 'bq-52',
    question: 'Who was the first king of Israel?',
    acceptedAnswers: ['saul', 'king saul'],
    displayAnswer: 'Saul',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '1 Samuel 10:1',
    explanation: 'Samuel took a flask of olive oil and poured it on Saul’s head and kissed him.'
  },
  {
    id: 'bq-53',
    question: 'Who led the Israelites after Moses died?',
    acceptedAnswers: ['joshua', 'joshua son of nun'],
    displayAnswer: 'Joshua',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Joshua 1:1-2',
    explanation: 'The LORD said to Joshua son of Nun, "Moses my servant is dead. Now then, you and all these people, get ready to cross the Jordan."'
  },
  {
    id: 'bq-54',
    question: 'Who was the mother of Samuel?',
    acceptedAnswers: ['hannah'],
    displayAnswer: 'Hannah',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '1 Samuel 1:20',
    explanation: 'Hannah conceived and gave birth to a son. She named him Samuel, saying, "Because I asked the LORD for him."'
  },
  {
    id: 'bq-55',
    question: 'Which prophet was taken up to heaven in a chariot of fire?',
    acceptedAnswers: ['elijah', 'prophet elijah', 'elias'],
    displayAnswer: 'Elijah',
    category: 'Prophets',
    difficulty: 'easy',
    verse: '2 Kings 2:11',
    explanation: 'Suddenly a chariot of fire and horses of fire appeared and separated the two of them, and Elijah went up to heaven in a whirlwind.'
  },
  {
    id: 'bq-56',
    question: 'What disease did Jesus heal 10 men of?',
    acceptedAnswers: ['leprosy', 'leper', 'lepers'],
    displayAnswer: 'Leprosy',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Luke 17:12-14',
    explanation: 'Ten men who had leprosy met him. As they went, they were cleansed.'
  },
  {
    id: 'bq-57',
    question: 'How many of the healed lepers came back to thank Jesus?',
    acceptedAnswers: ['one', '1', 'one man', '1 man', 'a samaritan'],
    displayAnswer: 'One',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Luke 17:15',
    explanation: 'One of them, when he saw he was healed, came back, praising God in a loud voice.'
  },
  {
    id: 'bq-58',
    question: 'Who was a tax collector before becoming a disciple?',
    acceptedAnswers: ['matthew', 'levi', 'saint matthew'],
    displayAnswer: 'Matthew',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 9:9',
    explanation: 'As Jesus went on from there, he saw a man named Matthew sitting at the tax collector’s booth.'
  },
  {
    id: 'bq-59',
    question: 'What short tax collector climbed a tree to see Jesus?',
    acceptedAnswers: ['zacchaeus', 'zaccheus'],
    displayAnswer: 'Zacchaeus',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 19:4',
    explanation: 'So he ran ahead and climbed a sycamore-fig tree to see him, since Jesus was coming that way.'
  },
  {
    id: 'bq-60',
    question: 'What did Judas do to identify Jesus to the soldiers?',
    acceptedAnswers: ['kissed him', 'a kiss', 'kiss', 'kissed jesus', 'gave him a kiss'],
    displayAnswer: 'Kissed him',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 22:47-48',
    explanation: 'Judas approached Jesus to kiss him, but Jesus asked him, "Judas, are you betraying the Son of Man with a kiss?"'
  },
  {
    id: 'bq-61',
    question: 'What was placed on Jesus\' head before his crucifixion?',
    acceptedAnswers: ['a crown of thorns', 'crown of thorns', 'thorns crown', 'thorns'],
    displayAnswer: 'A crown of thorns',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 27:29',
    explanation: 'They twisted together a crown of thorns and set it on his head.'
  },
  {
    id: 'bq-62',
    question: 'What did the dove bring back to Noah?',
    acceptedAnswers: ['an olive leaf', 'olive leaf', 'olive branch', 'an olive branch', 'a freshly plucked olive leaf'],
    displayAnswer: 'An olive leaf',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 8:11',
    explanation: 'When the dove returned to him in the evening, there in its beak was a freshly plucked olive leaf!'
  },
  {
    id: 'bq-63',
    question: 'How many plagues did God send on Egypt?',
    acceptedAnswers: ['10', 'ten', '10 plagues', 'ten plagues'],
    displayAnswer: '10',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 7-12',
    explanation: 'God sent ten plagues upon Egypt before Pharaoh let the Israelites go.'
  },
  {
    id: 'bq-64',
    question: 'What was the first plague on Egypt?',
    acceptedAnswers: ['water turned to blood', 'water to blood', 'blood', 'river of blood', 'nile turned to blood'],
    displayAnswer: 'Water turned to blood',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Exodus 7:20',
    explanation: 'All the water in the Nile was changed into blood.'
  },
  {
    id: 'bq-65',
    question: 'Who asked Pilate for Jesus\' body?',
    acceptedAnswers: ['joseph of arimathea', 'joseph arimathea'],
    displayAnswer: 'Joseph of Arimathea',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Mark 15:43',
    explanation: 'Joseph of Arimathea went boldly to Pilate and asked for Jesus’ body.'
  },
  {
    id: 'bq-66',
    question: 'Who was the Roman governor who sentenced Jesus to death?',
    acceptedAnswers: ['pontius pilate', 'pilate'],
    displayAnswer: 'Pontius Pilate',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 27:2',
    explanation: 'They bound him, led him away and handed him over to Pilate the governor.'
  },
  {
    id: 'bq-67',
    question: 'What was the name of the man who helped carry Jesus\' cross?',
    acceptedAnswers: ['simon of cyrene', 'simon cyrene', 'simon'],
    displayAnswer: 'Simon of Cyrene',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Mark 15:21',
    explanation: 'A certain man from Cyrene, Simon, the father of Alexander and Rufus, was passing by on his way in from the country, and they forced him to carry the cross.'
  },
  {
    id: 'bq-68',
    question: 'What was the giant tower the people tried to build to heaven?',
    acceptedAnswers: ['the tower of babel', 'tower of babel', 'babel'],
    displayAnswer: 'The Tower of Babel',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 11:4',
    explanation: 'They said, "Come, let us build ourselves a city, with a tower that reaches to the heavens."'
  },
  {
    id: 'bq-69',
    question: 'What happened to the people building the Tower of Babel?',
    acceptedAnswers: ['god confused their languages', 'confused their language', 'confused their speech', 'languages confused', 'scattered across the earth', 'languages were confused'],
    displayAnswer: 'God confused their languages',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 11:7-8',
    explanation: 'The LORD confused the language of the whole world and scattered them over the face of the whole earth.'
  },
  {
    id: 'bq-70',
    question: 'What did David use to soothe King Saul?',
    acceptedAnswers: ['a harp', 'harp', 'lyre', 'a lyre', 'playing music', 'playing the harp', 'playing the lyre'],
    displayAnswer: 'A harp',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: '1 Samuel 16:23',
    explanation: 'Whenever the spirit from God came on Saul, David would take up his lyre and play.'
  },
  {
    id: 'bq-71',
    question: 'Which book of the Bible is filled with wise sayings?',
    acceptedAnswers: ['proverbs', 'book of proverbs'],
    displayAnswer: 'Proverbs',
    category: 'Wisdom & Psalms',
    difficulty: 'easy',
    verse: 'Proverbs 1:1',
    explanation: 'The proverbs of Solomon son of David, king of Israel.'
  },
  {
    id: 'bq-72',
    question: 'Who wrote the majority of the New Testament letters?',
    acceptedAnswers: ['paul', 'apostle paul', 'saint paul'],
    displayAnswer: 'Paul',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Epistles of Paul',
    explanation: 'The Apostle Paul authored 13 epistles in the New Testament.'
  },
  {
    id: 'bq-73',
    question: "What was Paul's original name?",
    acceptedAnswers: ['saul', 'saul of tarsus'],
    displayAnswer: 'Saul',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Acts 9:1-4',
    explanation: 'Saul was breathing out murderous threats against the Lord’s disciples before encountering Christ.'
  },
  {
    id: 'bq-74',
    question: 'On what road was Paul blinded?',
    acceptedAnswers: ['the road to damascus', 'road to damascus', 'damascus road', 'damascus'],
    displayAnswer: 'The road to Damascus',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 9:3',
    explanation: 'As he neared Damascus on his journey, suddenly a light from heaven flashed around him.'
  },
  {
    id: 'bq-75',
    question: "What fell from Paul's eyes when his sight was restored?",
    acceptedAnswers: ['scales', 'something like scales', 'scale'],
    displayAnswer: 'Scales',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 9:18',
    explanation: 'Immediately, something like scales fell from Saul’s eyes, and he could see again.'
  },
  {
    id: 'bq-76',
    question: 'Who was the first Christian martyr?',
    acceptedAnswers: ['stephen', 'saint stephen', 'st stephen'],
    displayAnswer: 'Stephen',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 7:59-60',
    explanation: 'While they were stoning him, Stephen prayed, "Lord Jesus, receive my spirit."'
  },
  {
    id: 'bq-77',
    question: 'How was Stephen killed?',
    acceptedAnswers: ['by stoning', 'stoning', 'stoned', 'stoned to death'],
    displayAnswer: 'By stoning',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 7:58',
    explanation: 'They dragged Stephen out of the city and began to stone him.'
  },
  {
    id: 'bq-78',
    question: 'What was the name of the garden where Jesus prayed before his arrest?',
    acceptedAnswers: ['gethsemane', 'garden of gethsemane'],
    displayAnswer: 'Gethsemane',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 26:36',
    explanation: 'Then Jesus went with his disciples to a place called Gethsemane.'
  },
  {
    id: 'bq-79',
    question: "What happened to Lot's wife when she looked back?",
    acceptedAnswers: ['she turned into a pillar of salt', 'pillar of salt', 'turned to salt', 'became a pillar of salt', 'turned into salt'],
    displayAnswer: 'She turned into a pillar of salt',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 19:26',
    explanation: 'Lot’s wife looked back, and she became a pillar of salt.'
  },
  {
    id: 'bq-80',
    question: 'Which two cities did God destroy with fire and brimstone?',
    acceptedAnswers: ['sodom and gomorrah', 'sodom & gomorrah', 'sodom, gomorrah'],
    displayAnswer: 'Sodom and Gomorrah',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 19:24',
    explanation: 'Then the LORD rained down burning sulfur on Sodom and Gomorrah.'
  },
  {
    id: 'bq-81',
    question: 'Who was the oldest man in the Bible?',
    acceptedAnswers: ['methuselah'],
    displayAnswer: 'Methuselah',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 5:27',
    explanation: 'Altogether, Methuselah lived a total of 969 years, and then he died.'
  },
  {
    id: 'bq-82',
    question: 'How old was Methuselah when he died?',
    acceptedAnswers: ['969', '969 years old', 'nine hundred sixty nine', 'nine hundred and sixty-nine'],
    displayAnswer: '969',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 5:27',
    explanation: 'Altogether, Methuselah lived a total of 969 years, and then he died.'
  },
  {
    id: 'bq-83',
    question: "Who interpreted Pharaoh's dreams?",
    acceptedAnswers: ['joseph'],
    displayAnswer: 'Joseph',
    category: 'Prophets',
    difficulty: 'easy',
    verse: 'Genesis 41:15-16',
    explanation: 'Joseph answered Pharaoh, "I cannot do it, but God will give Pharaoh the answer he desires."'
  },
  {
    id: 'bq-84',
    question: 'Who was the brother of Moses?',
    acceptedAnswers: ['aaron'],
    displayAnswer: 'Aaron',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Exodus 4:14',
    explanation: 'Then the LORD’s anger burned against Moses and he said, "What about your brother, Aaron the Levite?"'
  },
  {
    id: 'bq-85',
    question: 'Who was the sister of Moses?',
    acceptedAnswers: ['miriam'],
    displayAnswer: 'Miriam',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Exodus 15:20',
    explanation: 'Then Miriam the prophet, Aaron’s sister, took a timbrel in her hand.'
  },
  {
    id: 'bq-86',
    question: 'What golden idol did the Israelites make at Mount Sinai?',
    acceptedAnswers: ['a golden calf', 'golden calf', 'the golden calf', 'calf'],
    displayAnswer: 'A golden calf',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 32:4',
    explanation: 'He took what they handed him and made it into an idol cast in the shape of a calf.'
  },
  {
    id: 'bq-87',
    question: 'What was the name of the promised land?',
    acceptedAnswers: ['canaan', 'land of canaan'],
    displayAnswer: 'Canaan',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 12:5',
    explanation: 'They set out for the land of Canaan, and they arrived there.'
  },
  {
    id: 'bq-88',
    question: 'Who were the two spies who gave a good report about Canaan?',
    acceptedAnswers: ['joshua and caleb', 'caleb and joshua'],
    displayAnswer: 'Joshua and Caleb',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Numbers 14:6-9',
    explanation: 'Joshua son of Nun and Caleb son of Jephunneh tore their clothes and urged Israel to trust God.'
  },
  {
    id: 'bq-89',
    question: 'Who was the brother of Mary and Martha whom Jesus raised from the dead?',
    acceptedAnswers: ['lazarus', 'lazarus of bethany'],
    displayAnswer: 'Lazarus',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'John 11:43-44',
    explanation: 'Jesus called in a loud voice, "Lazarus, come out!" The dead man came out.'
  },
  {
    id: 'bq-90',
    question: 'What did Jesus say is the greatest commandment?',
    acceptedAnswers: ['love god with all your heart soul and mind', 'love the lord your god', 'love god', 'love god with all your heart', 'to love god with all your heart, soul, and mind'],
    displayAnswer: 'Love God with all your heart, soul, and mind',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 22:37-38',
    explanation: 'Jesus replied: "Love the Lord your God with all your heart and with all your soul and with all your mind."'
  },
  {
    id: 'bq-91',
    question: "Which disciple doubted Jesus' resurrection until he saw the scars?",
    acceptedAnswers: ['thomas', 'doubting thomas'],
    displayAnswer: 'Thomas',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'John 20:25-28',
    explanation: 'Thomas said, "Unless I see the nail marks in his hands... I will not believe."'
  },
  {
    id: 'bq-92',
    question: 'What was the profession of Peter, Andrew, James, and John?',
    acceptedAnswers: ['fishermen', 'fisherman', 'fishing'],
    displayAnswer: 'Fishermen',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 4:18-21',
    explanation: 'As Jesus was walking beside the Sea of Galilee, he saw two brothers, Simon called Peter and his brother Andrew. They were casting a net into the lake, for they were fishermen.'
  },
  {
    id: 'bq-93',
    question: 'What did Jesus say he would make the fishermen?',
    acceptedAnswers: ['fishers of men', 'fishers of people'],
    displayAnswer: 'Fishers of men',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 4:19',
    explanation: '"Come, follow me," Jesus said, "and I will send you out to fish for people."'
  },
  {
    id: 'bq-94',
    question: 'How many books are in the Old Testament?',
    acceptedAnswers: ['39', 'thirty-nine', 'thirty nine', '39 books'],
    displayAnswer: '39',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Old Testament Canon',
    explanation: 'The Protestant canon of the Old Testament contains 39 books, from Genesis to Malachi.'
  },
  {
    id: 'bq-95',
    question: 'How many books are in the New Testament?',
    acceptedAnswers: ['27', 'twenty-seven', 'twenty seven', '27 books'],
    displayAnswer: '27',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'New Testament Canon',
    explanation: 'The New Testament contains 27 books, from Matthew to Revelation.'
  },
  {
    id: 'bq-96',
    question: 'How many books are in the Bible total?',
    acceptedAnswers: ['66', 'sixty-six', 'sixty six', '66 books'],
    displayAnswer: '66',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Holy Bible Canon',
    explanation: 'The standard Protestant Bible contains 66 books (39 in the Old Testament and 27 in the New Testament).'
  },
  {
    id: 'bq-97',
    question: 'What is the shortest verse in the Bible?',
    acceptedAnswers: ['jesus wept', '"jesus wept"', 'jesus wept.'],
    displayAnswer: '"Jesus wept."',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'John 11:35',
    explanation: 'John 11:35 contains just two words in English: "Jesus wept."'
  },
  {
    id: 'bq-98',
    question: "Who was Isaac's wife?",
    acceptedAnswers: ['rebekah', 'rebecca'],
    displayAnswer: 'Rebekah',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 24:67',
    explanation: 'Isaac brought her into the tent of his mother Sarah, and he married Rebekah.'
  },
  {
    id: 'bq-99',
    question: "Who were Isaac's twin sons?",
    acceptedAnswers: ['jacob and esau', 'esau and jacob'],
    displayAnswer: 'Jacob and Esau',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 25:24-26',
    explanation: 'When the time came for her to give birth, there were twin boys in her womb.'
  },
  {
    id: 'bq-100',
    question: 'Which son of Isaac traded his birthright for a bowl of stew?',
    acceptedAnswers: ['esau'],
    displayAnswer: 'Esau',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 25:33-34',
    explanation: 'So he swore an oath to him, selling his birthright to Jacob. Then Jacob gave Esau some bread and some lentil stew.'
  }
];

const P3: LegacyQ[] = [
  {
    id: 'bq-101',
    question: "What was Jacob's name changed to?",
    acceptedAnswers: ['israel'],
    displayAnswer: 'Israel',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 32:28',
    explanation: 'Then the man said, "Your name will no longer be Jacob, but Israel, because you have struggled with God and with humans and have overcome."'
  },
  {
    id: 'bq-102',
    question: 'How many sons did Jacob have?',
    acceptedAnswers: ['12', 'twelve', '12 sons', 'twelve sons'],
    displayAnswer: '12',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 35:22',
    explanation: 'Jacob had twelve sons, who became the patriarchs of the twelve tribes of Israel.'
  },
  {
    id: 'bq-103',
    question: 'What did Moses use to strike the rock for water?',
    acceptedAnswers: ['his staff', 'staff', 'rod', 'his rod', 'wooden staff', 'a staff'],
    displayAnswer: 'His staff',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Exodus 17:6',
    explanation: 'Strike the rock, and water will come out of it for the people to drink.'
  },
  {
    id: 'bq-104',
    question: 'Who was the woman who hid the Israelite spies in Jericho?',
    acceptedAnswers: ['rahab'],
    displayAnswer: 'Rahab',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Joshua 2:1-4',
    explanation: 'Rahab hid the two spies on the roof under stalks of flax.'
  },
  {
    id: 'bq-105',
    question: 'Who was the female judge of Israel?',
    acceptedAnswers: ['deborah'],
    displayAnswer: 'Deborah',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Judges 4:4',
    explanation: 'Now Deborah, a prophet, the wife of Lappidoth, was leading Israel at that time.'
  },
  {
    id: 'bq-106',
    question: 'Who defeated a Midianite army with only 300 men?',
    acceptedAnswers: ['gideon'],
    displayAnswer: 'Gideon',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Judges 7:7',
    explanation: 'The LORD said to Gideon, "With the three hundred men that lapped I will save you and give the Midianites into your hands."'
  },
  {
    id: 'bq-107',
    question: "Who was Ruth's mother-in-law?",
    acceptedAnswers: ['naomi'],
    displayAnswer: 'Naomi',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Ruth 1:16',
    explanation: 'Ruth replied, "Where you go I will go, and where you stay I will stay. Your people will be my people and your God my God."'
  },
  {
    id: 'bq-108',
    question: 'Who did Ruth marry in Bethlehem?',
    acceptedAnswers: ['boaz'],
    displayAnswer: 'Boaz',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Ruth 4:13',
    explanation: 'So Boaz took Ruth and she became his wife.'
  },
  {
    id: 'bq-109',
    question: "Who was David's best friend?",
    acceptedAnswers: ['jonathan', 'prince jonathan'],
    displayAnswer: 'Jonathan',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '1 Samuel 18:1',
    explanation: 'Jonathan became one in spirit with David, and he loved him as himself.'
  },
  {
    id: 'bq-110',
    question: "Which of David's sons rebelled against him?",
    acceptedAnswers: ['absalom'],
    displayAnswer: 'Absalom',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '2 Samuel 15:10',
    explanation: 'Absalom sent secret messengers throughout the tribes of Israel to proclaim him king.'
  },
  {
    id: 'bq-111',
    question: 'Who built the first temple in Jerusalem?',
    acceptedAnswers: ['solomon', 'king solomon'],
    displayAnswer: 'Solomon',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '1 Kings 6:1',
    explanation: 'Solomon began to build the temple of the LORD in Jerusalem.'
  },
  {
    id: 'bq-112',
    question: 'Which prophet challenged the prophets of Baal on Mount Carmel?',
    acceptedAnswers: ['elijah', 'prophet elijah'],
    displayAnswer: 'Elijah',
    category: 'Prophets',
    difficulty: 'easy',
    verse: '1 Kings 18:19',
    explanation: 'Now summon the people from all over Israel to meet me on Mount Carmel. And bring the four hundred and fifty prophets of Baal.'
  },
  {
    id: 'bq-113',
    question: "Who was Elijah's successor?",
    acceptedAnswers: ['elisha', 'prophet elisha'],
    displayAnswer: 'Elisha',
    category: 'Prophets',
    difficulty: 'easy',
    verse: '2 Kings 2:9-15',
    explanation: 'Elisha picked up Elijah’s cloak that had fallen and struck the water, inheriting a double portion of his spirit.'
  },
  {
    id: 'bq-114',
    question: 'Which Jewish woman became Queen of Persia?',
    acceptedAnswers: ['esther', 'queen esther', 'hadassah'],
    displayAnswer: 'Esther',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Esther 2:17',
    explanation: 'Now the king was attracted to Esther more than to any of the other women... so he set a royal crown on her head and made her queen.'
  },
  {
    id: 'bq-115',
    question: "Who was Esther's cousin who raised her?",
    acceptedAnswers: ['mordecai'],
    displayAnswer: 'Mordecai',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Esther 2:7',
    explanation: 'Mordecai had a cousin named Hadassah, whom he had brought up because she had neither father nor mother.'
  },
  {
    id: 'bq-116',
    question: 'Who plotted to kill all the Jews in Persia?',
    acceptedAnswers: ['haman'],
    displayAnswer: 'Haman',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Esther 3:6',
    explanation: 'Haman looked for a way to destroy all Mordecai’s people, the Jews, throughout the whole kingdom of Xerxes.'
  },
  {
    id: 'bq-117',
    question: 'Who lost his family, wealth, and health but remained faithful to God?',
    acceptedAnswers: ['job'],
    displayAnswer: 'Job',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Job 1:21-22',
    explanation: 'In all this, Job did not sin by charging God with wrongdoing.'
  },
  {
    id: 'bq-118',
    question: 'What is the longest book in the Bible?',
    acceptedAnswers: ['psalms', 'the book of psalms', 'the psalms'],
    displayAnswer: 'Psalms',
    category: 'Wisdom & Psalms',
    difficulty: 'easy',
    verse: 'Book of Psalms',
    explanation: 'The Book of Psalms contains 150 individual chapters.'
  },
  {
    id: 'bq-119',
    question: 'What is the longest Psalm?',
    acceptedAnswers: ['psalm 119', '119', 'psalms 119'],
    displayAnswer: 'Psalm 119',
    category: 'Wisdom & Psalms',
    difficulty: 'easy',
    verse: 'Psalm 119',
    explanation: 'Psalm 119 has 176 verses, celebrating the beauty and power of God’s law.'
  },
  {
    id: 'bq-120',
    question: 'What is the shortest Psalm?',
    acceptedAnswers: ['psalm 117', '117', 'psalms 117'],
    displayAnswer: 'Psalm 117',
    category: 'Wisdom & Psalms',
    difficulty: 'easy',
    verse: 'Psalm 117',
    explanation: 'Psalm 117 has only two verses, calling all nations to praise the LORD.'
  },
  {
    id: 'bq-121',
    question: 'Who were the three friends cast into the fiery furnace?',
    acceptedAnswers: ['shadrach meshach and abednego', 'shadrach, meshach, and abednego', 'shadrach meshach abednego', 'shadrach, meshach, abednego'],
    displayAnswer: 'Shadrach, Meshach, and Abednego',
    category: 'Prophets',
    difficulty: 'easy',
    verse: 'Daniel 3:19-25',
    explanation: 'The fire did not burn their clothes or hair, and a fourth figure like a son of the gods walked with them in the flames.'
  },
  {
    id: 'bq-122',
    question: 'Which king ordered the three men into the furnace?',
    acceptedAnswers: ['nebuchadnezzar', 'king nebuchadnezzar'],
    displayAnswer: 'Nebuchadnezzar',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Daniel 3:19',
    explanation: 'Then Nebuchadnezzar was furious with Shadrach, Meshach and Abednego.'
  },
  {
    id: 'bq-123',
    question: 'Which prophet married a prostitute named Gomer?',
    acceptedAnswers: ['hosea', 'prophet hosea'],
    displayAnswer: 'Hosea',
    category: 'Prophets',
    difficulty: 'easy',
    verse: 'Hosea 1:2',
    explanation: 'The LORD said to him, "Go, marry a promiscuous woman and have children with her, for like an adulterous wife this land is guilty of unfaithfulness to the LORD."'
  },
  {
    id: 'bq-124',
    question: 'What gifts did the wise men bring Jesus?',
    acceptedAnswers: ['gold frankincense and myrrh', 'gold, frankincense, and myrrh', 'gold frankincense myrrh', 'gold, frankincense, myrrh'],
    displayAnswer: 'Gold, frankincense, and myrrh',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 2:11',
    explanation: 'They opened their treasures and presented him with gifts of gold, frankincense and myrrh.'
  },
  {
    id: 'bq-125',
    question: 'Who warned Joseph to flee to Egypt with Mary and Jesus?',
    acceptedAnswers: ['an angel in a dream', 'an angel', 'angel', 'angel of the lord', 'the angel of the lord in a dream'],
    displayAnswer: 'An angel in a dream',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 2:13',
    explanation: 'An angel of the Lord appeared to Joseph in a dream. "Get up," he said, "take the child and his mother and escape to Egypt."'
  },
  {
    id: 'bq-126',
    question: 'Which king tried to kill baby Jesus?',
    acceptedAnswers: ['herod', 'king herod', 'herod the great'],
    displayAnswer: 'Herod',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 2:16',
    explanation: 'When Herod realized that he had been outwitted by the Magi, he gave orders to kill all the boys in Bethlehem who were two years old and under.'
  },
  {
    id: 'bq-127',
    question: 'How old was Jesus when he was left behind at the temple?',
    acceptedAnswers: ['12', 'twelve', '12 years old', 'twelve years old'],
    displayAnswer: '12',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 2:42',
    explanation: 'When he was twelve years old, they went up to the festival, according to the custom.'
  },
  {
    id: 'bq-128',
    question: 'What did John the Baptist eat in the desert?',
    acceptedAnswers: ['locusts and wild honey', 'locusts and honey', 'wild honey and locusts', 'locusts & wild honey'],
    displayAnswer: 'Locusts and wild honey',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 3:4',
    explanation: 'His food was locusts and wild honey.'
  },
  {
    id: 'bq-129',
    question: 'How long did Jesus fast in the desert?',
    acceptedAnswers: ['40 days and nights', '40 days and 40 nights', '40 days', 'forty days', 'forty days and forty nights'],
    displayAnswer: '40 days and nights',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 4:2',
    explanation: 'After fasting forty days and forty nights, he was hungry.'
  },
  {
    id: 'bq-130',
    question: 'Who tempted Jesus in the wilderness?',
    acceptedAnswers: ['satan', 'the devil', 'devil', 'lucifer'],
    displayAnswer: 'Satan',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 4:1-11',
    explanation: 'Jesus was led by the Spirit into the wilderness to be tempted by the devil.'
  },
  {
    id: 'bq-131',
    question: 'Who asked how to be born again?',
    acceptedAnswers: ['nicodemus'],
    displayAnswer: 'Nicodemus',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'John 3:1-4',
    explanation: 'Nicodemus, a member of the Jewish ruling council, came to Jesus by night.'
  },
  {
    id: 'bq-132',
    question: 'In the Sermon on the Mount, what are the blessings called?',
    acceptedAnswers: ['the beatitudes', 'beatitudes'],
    displayAnswer: 'The Beatitudes',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 5:3-12',
    explanation: 'Blessed are the poor in spirit, for theirs is the kingdom of heaven.'
  },
  {
    id: 'bq-133',
    question: 'Which prayer did Jesus teach his disciples?',
    acceptedAnswers: ["the lord's prayer", "the lords prayer", "lords prayer", "our father", "the our father"],
    displayAnswer: "The Lord's Prayer",
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 6:9-13',
    explanation: 'This, then, is how you should pray: "Our Father in heaven, hallowed be your name..."'
  },
  {
    id: 'bq-134',
    question: "Whose daughter did Jesus raise from the dead?",
    acceptedAnswers: ['jairus', 'jairus daughter', 'jairus\'', 'jairus’s'],
    displayAnswer: 'Jairus',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Mark 5:22-42',
    explanation: 'Taking her by the hand he said to her, "Talitha koum!" which means "Little girl, I say to you, arise!"'
  },
  {
    id: 'bq-135',
    question: 'What did the woman with the issue of blood touch to be healed?',
    acceptedAnswers: ["the hem of jesus' cloak", "hem of his garment", "hem of his cloak", "his cloak", "his garment", "edge of his robe", "hem", "the hem of his garment"],
    displayAnswer: "The hem of Jesus' cloak",
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Matthew 9:20-22',
    explanation: 'She said to herself, "If I only touch his cloak, I will be healed."'
  },
  {
    id: 'bq-136',
    question: 'Which pool in Jerusalem did Jesus heal a paralysed man at?',
    acceptedAnswers: ['bethesda', 'pool of bethesda'],
    displayAnswer: 'Bethesda',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'John 5:2-9',
    explanation: 'Now there is in Jerusalem near the Sheep Gate a pool, which in Aramaic is called Bethesda.'
  },
  {
    id: 'bq-137',
    question: 'What did Jesus feed the 4,000 with?',
    acceptedAnswers: ['seven loaves and a few small fish', '7 loaves and a few fish', 'seven loaves and fish', '7 loaves and small fish'],
    displayAnswer: 'Seven loaves and a few small fish',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Matthew 15:34-38',
    explanation: 'Jesus took the seven loaves and the fish, and when he had given thanks, he broke them and gave them to the disciples.'
  },
  {
    id: 'bq-138',
    question: "Who was the high priest during Jesus' trial?",
    acceptedAnswers: ['caiaphas', 'joseph caiaphas'],
    displayAnswer: 'Caiaphas',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 26:57',
    explanation: 'Those who had arrested Jesus took him to Caiaphas the high priest.'
  },
  {
    id: 'bq-139',
    question: "What was the name of the high priest's servant whose ear Peter cut off?",
    acceptedAnswers: ['malchus'],
    displayAnswer: 'Malchus',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'John 18:10',
    explanation: 'Then Simon Peter, who had a sword, drew it and struck the high priest’s servant, cutting off his right ear. The servant’s name was Malchus.'
  },
  {
    id: 'bq-140',
    question: 'What did the rooster do after Peter denied Jesus the third time?',
    acceptedAnswers: ['crowed', 'crow', 'it crowed', 'crowed twice', 'rooster crowed'],
    displayAnswer: 'Crowed',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 22:60',
    explanation: 'Just as he was speaking, the rooster crowed.'
  },
  {
    id: 'bq-141',
    question: 'What criminal was released instead of Jesus?',
    acceptedAnswers: ['barabbas'],
    displayAnswer: 'Barabbas',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 27:26',
    explanation: 'Then Pilate released Barabbas to them, but had Jesus flogged and handed him over to be crucified.'
  },
  {
    id: 'bq-142',
    question: 'What language was the New Testament originally written in?',
    acceptedAnswers: ['greek', 'ancient greek', 'koine greek'],
    displayAnswer: 'Greek',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'New Testament History',
    explanation: 'The New Testament was originally penned in Koine (common) Greek.'
  },
  {
    id: 'bq-143',
    question: 'What language was most of the Old Testament originally written in?',
    acceptedAnswers: ['hebrew', 'ancient hebrew', 'classical hebrew'],
    displayAnswer: 'Hebrew',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Old Testament History',
    explanation: 'The Hebrew Scriptures (Old Testament) were written primarily in biblical Hebrew with small portions in Aramaic.'
  },
  {
    id: 'bq-144',
    question: 'What did the soldiers cast lots for at the crucifixion?',
    acceptedAnswers: ["jesus' clothes", 'jesus clothes', 'his clothes', 'his garments', 'his robe', 'clothes of jesus'],
    displayAnswer: "Jesus' clothes",
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'John 19:23-24',
    explanation: 'They said to each other, "Let’s not tear it. Let’s decide by lot who will get it."'
  },
  {
    id: 'bq-145',
    question: 'What does "Golgotha" mean?',
    acceptedAnswers: ['place of the skull', 'the place of the skull', 'skull', 'place of skull'],
    displayAnswer: 'Place of the Skull',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 27:33',
    explanation: 'They came to a place called Golgotha (which means "the place of the skull").'
  },
  {
    id: 'bq-146',
    question: "Who wrapped Jesus' body in linen?",
    acceptedAnswers: ['joseph of arimathea', 'joseph arimathea', 'nicodemus and joseph of arimathea'],
    displayAnswer: 'Joseph of Arimathea',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 27:59',
    explanation: 'Joseph took the body, wrapped it in a clean linen cloth, and placed it in his own new tomb.'
  },
  {
    id: 'bq-147',
    question: 'On what day of the week did Jesus rise from the dead?',
    acceptedAnswers: ['sunday', 'first day of the week', 'the first day of the week'],
    displayAnswer: 'Sunday',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Mark 16:9',
    explanation: 'When Jesus rose early on the first day of the week, he appeared first to Mary Magdalene.'
  },
  {
    id: 'bq-148',
    question: 'Who did Jesus ask to take care of his mother Mary?',
    acceptedAnswers: ['john', 'apostle john', 'john the apostle', 'the beloved disciple'],
    displayAnswer: 'John',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'John 19:26-27',
    explanation: 'When Jesus saw his mother there, and the disciple whom he loved standing nearby, he said to her, "Woman, here is your son," and to the disciple, "Here is your mother."'
  },
  {
    id: 'bq-149',
    question: 'What happened on the Day of Pentecost?',
    acceptedAnswers: ['the holy spirit came upon the disciples', 'holy spirit came', 'holy spirit fell on the disciples', 'outpouring of the holy spirit', 'coming of the holy spirit', 'the holy spirit descended'],
    displayAnswer: 'The Holy Spirit came upon the disciples',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 2:1-4',
    explanation: 'All of them were filled with the Holy Spirit and began to speak in other tongues as the Spirit enabled them.'
  },
  {
    id: 'bq-150',
    question: 'What did the disciples appear to have on their heads at Pentecost?',
    acceptedAnswers: ['tongues of fire', 'tongues of flame', 'fire', 'flames of fire'],
    displayAnswer: 'Tongues of fire',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 2:3',
    explanation: 'They saw what seemed to be tongues of fire that separated and came to rest on each of them.'
  }
];

const P4: LegacyQ[] = [
  {
    id: 'bq-151',
    question: 'Who preached the first Christian sermon at Pentecost?',
    acceptedAnswers: ['peter', 'apostle peter', 'simon peter'],
    displayAnswer: 'Peter',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 2:14',
    explanation: 'Then Peter stood up with the Eleven, raised his voice and addressed the crowd.'
  },
  {
    id: 'bq-152',
    question: 'Who lied to the Holy Spirit about money and fell dead?',
    acceptedAnswers: ['ananias and sapphira', 'ananias & sapphira', 'ananias and saphira', 'sapphira and ananias'],
    displayAnswer: 'Ananias and Sapphira',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 5:1-10',
    explanation: 'When Ananias heard this, he fell down and died. About three hours later his wife Sapphira also fell down at his feet and died.'
  },
  {
    id: 'bq-153',
    question: 'Which book comes immediately after the Gospels?',
    acceptedAnswers: ['acts', 'acts of the apostles', 'the book of acts'],
    displayAnswer: 'Acts',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'New Testament Canon',
    explanation: 'The Acts of the Apostles immediately follows the Gospel of John.'
  },
  {
    id: 'bq-154',
    question: 'What is the last word in the Bible?',
    acceptedAnswers: ['amen', '"amen"', 'amen.'],
    displayAnswer: 'Amen',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Revelation 22:21',
    explanation: 'The grace of the Lord Jesus be with God’s people. Amen.'
  },
  {
    id: 'bq-155',
    question: 'Who wrote the book of Revelation?',
    acceptedAnswers: ['john', 'apostle john', 'john the apostle', 'saint john'],
    displayAnswer: 'John',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Revelation 1:1-2',
    explanation: 'He made it known by sending his angel to his servant John.'
  },
  {
    id: 'bq-156',
    question: 'In the parable of the sower, what does the seed represent?',
    acceptedAnswers: ['the word of god', 'word of god', 'gods word', 'the word'],
    displayAnswer: 'The Word of God',
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Luke 8:11',
    explanation: 'This is the meaning of the parable: The seed is the word of God.'
  },
  {
    id: 'bq-157',
    question: 'In a famous parable, who helped the beaten man on the road to Jericho?',
    acceptedAnswers: ['the good samaritan', 'good samaritan', 'a samaritan', 'samaritan'],
    displayAnswer: 'The Good Samaritan',
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Luke 10:33',
    explanation: 'A Samaritan, as he traveled, came where the man was; and when he saw him, he took pity on him.'
  },
  {
    id: 'bq-158',
    question: 'In a famous parable, what animals did the prodigal son feed?',
    acceptedAnswers: ['pigs', 'swine', 'hogs', 'the pigs'],
    displayAnswer: 'Pigs',
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Luke 15:15',
    explanation: 'He went and hired himself out to a citizen of that country, who sent him to his fields to feed pigs.'
  },
  {
    id: 'bq-159',
    question: 'What was the name of the beggar in the parable of the rich man?',
    acceptedAnswers: ['lazarus', 'beggar lazarus'],
    displayAnswer: 'Lazarus',
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Luke 16:20',
    explanation: 'At his gate was laid a beggar named Lazarus, covered with sores.'
  },
  {
    id: 'bq-160',
    question: "Which angel appeared to Mary to announce Jesus' birth?",
    acceptedAnswers: ['gabriel', 'archangel gabriel', 'angel gabriel'],
    displayAnswer: 'Gabriel',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 1:26',
    explanation: 'God sent the angel Gabriel to Nazareth, a town in Galilee, to a virgin pledged to be married to a man named Joseph.'
  },
  {
    id: 'bq-161',
    question: 'Which angel is described as an archangel?',
    acceptedAnswers: ['michael', 'archangel michael', 'saint michael'],
    displayAnswer: 'Michael',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Jude 1:9',
    explanation: 'But even the archangel Michael, when he was disputing with the devil about the body of Moses, did not dare condemn him.'
  },
  {
    id: 'bq-162',
    question: 'Who was the father of John the Baptist?',
    acceptedAnswers: ['zechariah', 'zacharias', 'zachary'],
    displayAnswer: 'Zechariah',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Luke 1:5',
    explanation: 'There was a priest named Zechariah, who belonged to the priestly division of Abijah.'
  },
  {
    id: 'bq-163',
    question: 'Who was the mother of John the Baptist?',
    acceptedAnswers: ['elizabeth', 'elisabeth'],
    displayAnswer: 'Elizabeth',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Luke 1:5',
    explanation: 'His wife Elizabeth was also a descendant of Aaron.'
  },
  {
    id: 'bq-164',
    question: 'What did Zechariah lose when he doubted the angel?',
    acceptedAnswers: ['his ability to speak', 'his speech', 'his voice', 'ability to speak', 'speech', 'voice'],
    displayAnswer: 'His ability to speak',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 1:20',
    explanation: 'And now you will be silent and not able to speak until the day this happens, because you did not believe my words.'
  },
  {
    id: 'bq-165',
    question: 'Which prophet foretold that a virgin would give birth to Immanuel?',
    acceptedAnswers: ['isaiah', 'prophet isaiah', 'esaias'],
    displayAnswer: 'Isaiah',
    category: 'Prophets',
    difficulty: 'easy',
    verse: 'Isaiah 7:14',
    explanation: 'Therefore the Lord himself will give you a sign: The virgin will conceive and give birth to a son, and will call him Immanuel.'
  },
  {
    id: 'bq-166',
    question: 'How many days after his resurrection did Jesus ascend to heaven?',
    acceptedAnswers: ['40', 'forty', '40 days', 'forty days'],
    displayAnswer: '40',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 1:3',
    explanation: 'He appeared to them over a period of forty days and spoke about the kingdom of God.'
  },
  {
    id: 'bq-167',
    question: 'Who replaced Judas Iscariot as the twelfth apostle?',
    acceptedAnswers: ['matthias', 'saint matthias'],
    displayAnswer: 'Matthias',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Acts 1:26',
    explanation: 'Then they cast lots, and the lot fell to Matthias; so he was added to the eleven apostles.'
  },
  {
    id: 'bq-168',
    question: 'Who was the older sister of Rachel?',
    acceptedAnswers: ['leah'],
    displayAnswer: 'Leah',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 29:16',
    explanation: 'Now Laban had two daughters; the name of the older was Leah, and the name of the younger was Rachel.'
  },
  {
    id: 'bq-169',
    question: 'What did God create on the first day?',
    acceptedAnswers: ['light', 'the light'],
    displayAnswer: 'Light',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 1:3',
    explanation: 'And God said, "Let there be light," and there was light.'
  },
  {
    id: 'bq-170',
    question: "Who was Adam and Eve's first son?",
    acceptedAnswers: ['cain'],
    displayAnswer: 'Cain',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 4:1',
    explanation: 'Adam made love to his wife Eve, and she became pregnant and gave birth to Cain.'
  },
  {
    id: 'bq-171',
    question: "Who was Cain's brother whom he killed?",
    acceptedAnswers: ['abel'],
    displayAnswer: 'Abel',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 4:8',
    explanation: 'Cain attacked his brother Abel and killed him.'
  },
  {
    id: 'bq-172',
    question: "What was the name of Adam and Eve's third son?",
    acceptedAnswers: ['seth'],
    displayAnswer: 'Seth',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 4:25',
    explanation: 'Adam made love to his wife again, and she gave birth to a son and named him Seth.'
  },
  {
    id: 'bq-173',
    question: 'How many people were saved on the ark?',
    acceptedAnswers: ['eight', '8', '8 people', 'eight people'],
    displayAnswer: 'Eight',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: '1 Peter 3:20',
    explanation: 'In the ark only a few people, eight in all, were saved through water.'
  },
  {
    id: 'bq-174',
    question: "Who was Abraham's nephew?",
    acceptedAnswers: ['lot'],
    displayAnswer: 'Lot',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 12:5',
    explanation: 'He took his wife Sarai, his nephew Lot, all the possessions they had accumulated.'
  },
  {
    id: 'bq-175',
    question: "What was the name of Abraham's first son, born to Hagar?",
    acceptedAnswers: ['ishmael'],
    displayAnswer: 'Ishmael',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 16:15',
    explanation: 'So Hagar bore Abram a son, and Abram gave the name Ishmael to the son she had borne.'
  },
  {
    id: 'bq-176',
    question: 'What did God ask Abraham to sacrifice to test his faith?',
    acceptedAnswers: ['his son, isaac', 'his son isaac', 'isaac', 'his son'],
    displayAnswer: 'His son, Isaac',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 22:2',
    explanation: 'Then God said, "Take your son, your only son, whom you love—Isaac—and go to the region of Moriah. Sacrifice him there as a burnt offering."'
  },
  {
    id: 'bq-177',
    question: 'What animal was caught in the thicket to replace Isaac?',
    acceptedAnswers: ['a ram', 'ram', 'a ram caught in a thicket', 'male sheep'],
    displayAnswer: 'A ram',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 22:13',
    explanation: 'Abraham looked up and there in a thicket he saw a ram caught by its horns.'
  },
  {
    id: 'bq-178',
    question: "Who was Jacob's favourite wife?",
    acceptedAnswers: ['rachel'],
    displayAnswer: 'Rachel',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 29:30',
    explanation: 'Jacob loved Rachel more than Leah.'
  },
  {
    id: 'bq-179',
    question: "Who was Jacob's first wife?",
    acceptedAnswers: ['leah'],
    displayAnswer: 'Leah',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 29:23-25',
    explanation: 'When evening came, Laban took his daughter Leah and brought her to Jacob.'
  },
  {
    id: 'bq-180',
    question: 'Who found baby Moses in the river?',
    acceptedAnswers: ["pharaoh's daughter", "pharaohs daughter", "daughter of pharaoh", "the daughter of pharaoh"],
    displayAnswer: "Pharaoh's daughter",
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Exodus 2:5',
    explanation: 'Then Pharaoh’s daughter went down to the Nile to bathe, and her attendants were walking along the riverbank. She saw the basket.'
  },
  {
    id: 'bq-181',
    question: 'What was the last plague on Egypt?',
    acceptedAnswers: ['death of the firstborn', 'death of firstborn', 'firstborn sons died', 'plague on the firstborn'],
    displayAnswer: 'Death of the firstborn',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 12:29',
    explanation: 'At midnight the LORD struck down all the firstborn in Egypt.'
  },
  {
    id: 'bq-182',
    question: 'What Jewish festival commemorates the Israelites leaving Egypt?',
    acceptedAnswers: ['passover', 'pesach'],
    displayAnswer: 'Passover',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 12:14',
    explanation: 'This is a day you are to commemorate; for the generations to come you shall celebrate it as a festival to the LORD.'
  },
  {
    id: 'bq-183',
    question: 'What did God provide for the Israelites to drink from in the desert?',
    acceptedAnswers: ['a rock', 'rock', 'water from a rock', 'water from the rock'],
    displayAnswer: 'A rock',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Exodus 17:6',
    explanation: 'Strike the rock, and water will come out of it for the people to drink.'
  },
  {
    id: 'bq-184',
    question: 'What held the Ten Commandments?',
    acceptedAnswers: ['the ark of the covenant', 'ark of the covenant', 'the ark'],
    displayAnswer: 'The Ark of the Covenant',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 25:16',
    explanation: 'Then put in the ark the tablets of the covenant law, which I will give you.'
  },
  {
    id: 'bq-185',
    question: 'What river did the Israelites cross to enter the Promised Land?',
    acceptedAnswers: ['the river jordan', 'river jordan', 'jordan river', 'jordan'],
    displayAnswer: 'The River Jordan',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Joshua 3:17',
    explanation: 'The priests who carried the ark of the covenant of the LORD stopped in the middle of the Jordan and stood on dry ground.'
  },
  {
    id: 'bq-186',
    question: 'What did the priests carry when crossing the River Jordan?',
    acceptedAnswers: ['the ark of the covenant', 'ark of the covenant', 'ark'],
    displayAnswer: 'The Ark of the Covenant',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Joshua 3:6',
    explanation: 'Joshua said to the priests, "Take up the ark of the covenant and pass on ahead of the people."'
  },
  {
    id: 'bq-187',
    question: 'Who stole plunder from Jericho and brought a curse on Israel?',
    acceptedAnswers: ['achan'],
    displayAnswer: 'Achan',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Joshua 7:1',
    explanation: 'Achan son of Karmi took some of the devoted things; so the LORD’s anger burned against Israel.'
  },
  {
    id: 'bq-188',
    question: "What was King David's father's name?",
    acceptedAnswers: ['jesse'],
    displayAnswer: 'Jesse',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '1 Samuel 16:1',
    explanation: 'The LORD said to Samuel, "I am sending you to Jesse of Bethlehem. I have chosen one of his sons to be king."'
  },
  {
    id: 'bq-189',
    question: 'Who did David commit adultery with?',
    acceptedAnswers: ['bathsheba'],
    displayAnswer: 'Bathsheba',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '2 Samuel 11:2-4',
    explanation: 'From the roof he saw a woman bathing... the woman was Bathsheba, the daughter of Eliam and the wife of Uriah the Hittite.'
  },
  {
    id: 'bq-190',
    question: 'What did Solomon ask God for?',
    acceptedAnswers: ['wisdom', 'a discerning heart', 'wisdom and knowledge', 'understanding'],
    displayAnswer: 'Wisdom',
    category: 'Wisdom & Psalms',
    difficulty: 'easy',
    verse: '1 Kings 3:9',
    explanation: 'So give your servant a discerning heart to govern your people and to distinguish between right and wrong.'
  },
  {
    id: 'bq-191',
    question: 'Who was the evil queen who married King Ahab?',
    acceptedAnswers: ['jezebel', 'queen jezebel'],
    displayAnswer: 'Jezebel',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '1 Kings 16:31',
    explanation: 'Ahab married Jezebel daughter of Ethbaal king of the Sidonians, and began to serve Baal.'
  },
  {
    id: 'bq-192',
    question: 'To which city did God tell Jonah to go?',
    acceptedAnswers: ['nineveh', 'city of nineveh'],
    displayAnswer: 'Nineveh',
    category: 'Prophets',
    difficulty: 'easy',
    verse: 'Jonah 1:2',
    explanation: 'Go to the great city of Nineveh and preach against it, because its wickedness has come up before me.'
  },
  {
    id: 'bq-193',
    question: 'Who was the king of Babylon who threw Daniel in the den?',
    acceptedAnswers: ['king darius', 'darius', 'darius the mede'],
    displayAnswer: 'King Darius',
    category: 'Prophets',
    difficulty: 'easy',
    verse: 'Daniel 6:6-16',
    explanation: 'So King Darius put the decree in writing... and gave the order to throw Daniel into the lions’ den.'
  },
  {
    id: 'bq-194',
    question: 'What queen saved the Jews from being destroyed?',
    acceptedAnswers: ['esther', 'queen esther'],
    displayAnswer: 'Esther',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Esther 7:3',
    explanation: 'Queen Esther answered, "If I have found favor with you, Your Majesty, grant me my life—this is my petition. And spare my people."'
  },
  {
    id: 'bq-195',
    question: 'What relation was John the Baptist to Jesus?',
    acceptedAnswers: ['cousin', 'cousins', 'second cousin'],
    displayAnswer: 'Cousin',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 1:36',
    explanation: 'Even Elizabeth your relative is going to have a child in her old age.'
  },
  {
    id: 'bq-196',
    question: 'What descended like a dove at Jesus\' baptism?',
    acceptedAnswers: ['the holy spirit', 'holy spirit', 'spirit of god'],
    displayAnswer: 'The Holy Spirit',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 3:16',
    explanation: 'He saw the Spirit of God descending like a dove and alighting on him.'
  },
  {
    id: 'bq-197',
    question: 'What did Jesus say to the storm on the Sea of Galilee?',
    acceptedAnswers: ['"peace, be still."', 'peace be still', 'peace, be still', 'quiet! be still!'],
    displayAnswer: '"Peace, be still."',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Mark 4:39',
    explanation: 'He got up, rebuked the wind and said to the waves, "Quiet! Be still!" Then the wind died down and it was completely calm.'
  },
  {
    id: 'bq-198',
    question: 'Who was the sister of Mary and Lazarus?',
    acceptedAnswers: ['martha'],
    displayAnswer: 'Martha',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 10:38',
    explanation: 'A woman named Martha opened her home to him. She had a sister called Mary.'
  },
  {
    id: 'bq-199',
    question: "Which disciple found a coin in a fish's mouth?",
    acceptedAnswers: ['peter', 'simon peter'],
    displayAnswer: 'Peter',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Matthew 17:27',
    explanation: 'Go to the lake and throw out your line. Take the first fish you catch; open its mouth and you will find a four-drachma coin.'
  },
  {
    id: 'bq-200',
    question: 'In the parable of the lost sheep, how many sheep did the shepherd leave to find the one?',
    acceptedAnswers: ['99', 'ninety-nine', 'ninety nine', '99 sheep'],
    displayAnswer: '99',
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Luke 15:4',
    explanation: 'Doesn’t he leave the ninety-nine in the open country and go after the lost sheep until he finds it?'
  }
];

const P5: LegacyQ[] = [
  {
    id: 'bq-201',
    question: "In the parable of the prodigal son, what did the father put on the returning son's finger?",
    acceptedAnswers: ['a ring', 'ring', 'gold ring'],
    displayAnswer: 'A ring',
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Luke 15:22',
    explanation: 'Put a ring on his finger and sandals on his feet.'
  },
  {
    id: 'bq-202',
    question: 'What did the woman in the parable sweep her house to find?',
    acceptedAnswers: ['a lost coin', 'lost coin', 'a coin', 'coin', 'lost silver coin'],
    displayAnswer: 'A lost coin',
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Luke 15:8',
    explanation: 'Or suppose a woman has ten silver coins and loses one. Doesn’t she light a lamp, sweep the house and search carefully until she finds it?'
  },
  {
    id: 'bq-203',
    question: 'Who did Jesus call the "light of the world"?',
    acceptedAnswers: ['his followers (or himself)', 'his followers', 'his disciples', 'believers', 'christians', 'himself', 'jesus'],
    displayAnswer: 'His followers (or Himself)',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 5:14 / John 8:12',
    explanation: 'Jesus said to His disciples "You are the light of the world" and also declared "I am the light of the world."'
  },
  {
    id: 'bq-204',
    question: 'What did Jesus say is easier for a camel to go through than for a rich man to enter heaven?',
    acceptedAnswers: ['the eye of a needle', 'eye of a needle', 'needle eye', 'a needle’s eye'],
    displayAnswer: 'The eye of a needle',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 19:24',
    explanation: 'It is easier for a camel to go through the eye of a needle than for someone who is rich to enter the kingdom of God.'
  },
  {
    id: 'bq-205',
    question: 'How many virgins had oil in their lamps in Jesus\' parable?',
    acceptedAnswers: ['five', '5', '5 virgins', 'five virgins'],
    displayAnswer: 'Five',
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Matthew 25:2',
    explanation: 'Five of them were foolish and five were wise. The wise ones took oil in jars along with their lamps.'
  },
  {
    id: 'bq-206',
    question: 'How many virgins did not have oil in their lamps in Jesus\' parable?',
    acceptedAnswers: ['five', '5', '5 virgins', 'five virgins'],
    displayAnswer: 'Five',
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Matthew 25:3',
    explanation: 'The foolish ones took their lamps but did not take any oil with them.'
  },
  {
    id: 'bq-207',
    question: 'What did the man who received one talent do with it?',
    acceptedAnswers: ['buried it', 'buried it in the ground', 'hid it in the ground', 'hid it', 'buried it in the dirt'],
    displayAnswer: 'Buried it',
    category: 'Parables',
    difficulty: 'easy',
    verse: 'Matthew 25:18',
    explanation: 'The man who had received one talent went off, dug a hole in the ground and hid his master’s money.'
  },
  {
    id: 'bq-208',
    question: 'What did Jesus call the Pharisees?',
    acceptedAnswers: ['hypocrites', 'blind guides', 'whitewashed tombs', 'snakes'],
    displayAnswer: 'Hypocrites',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 23:13',
    explanation: 'Woe to you, teachers of the law and Pharisees, you hypocrites!'
  },
  {
    id: 'bq-209',
    question: 'What was Jesus accused of by the religious leaders?',
    acceptedAnswers: ['blasphemy', 'claiming to be god', 'blaspheming'],
    displayAnswer: 'Blasphemy',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 26:65',
    explanation: 'The high priest tore his clothes and said, "He has spoken blasphemy! Why do we need any more witnesses?"'
  },
  {
    id: 'bq-210',
    question: 'Who did Jesus say we should love as ourselves?',
    acceptedAnswers: ['our neighbour', 'our neighbor', 'neighbor', 'neighbour'],
    displayAnswer: 'Our neighbour',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Mark 12:31',
    explanation: 'The second is this: "Love your neighbor as yourself." There is no commandment greater than these.'
  },
  {
    id: 'bq-211',
    question: 'What feast was Jesus celebrating at the Last Supper?',
    acceptedAnswers: ['passover', 'the passover', 'pesach'],
    displayAnswer: 'Passover',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Luke 22:15',
    explanation: 'He said to them, "I have eagerly desired to eat this Passover with you before I suffer."'
  },
  {
    id: 'bq-212',
    question: 'What did Jesus wash for his disciples at the Last Supper?',
    acceptedAnswers: ['their feet', 'feet', 'disciples feet', 'the disciples feet'],
    displayAnswer: 'Their feet',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'John 13:5',
    explanation: 'After that, he poured water into a basin and began to wash his disciples’ feet.'
  },
  {
    id: 'bq-213',
    question: "Who cut off the high priest's servant's ear?",
    acceptedAnswers: ['peter', 'simon peter'],
    displayAnswer: 'Peter',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'John 18:10',
    explanation: 'Simon Peter drew his sword and struck the high priest’s servant Malchus.'
  },
  {
    id: 'bq-214',
    question: "Who washed his hands of Jesus' blood?",
    acceptedAnswers: ['pontius pilate', 'pilate'],
    displayAnswer: 'Pontius Pilate',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 27:24',
    explanation: 'Pilate took water and washed his hands in front of the crowd. "I am innocent of this man’s blood," he said.'
  },
  {
    id: 'bq-215',
    question: 'What inscription was placed above Jesus on the cross?',
    acceptedAnswers: ['king of the jews', 'this is jesus king of the jews', 'inri', 'this is jesus the king of the jews'],
    displayAnswer: 'King of the Jews',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 27:37',
    explanation: 'Above his head they placed the written charge against him: THIS IS JESUS, THE KING OF THE JEWS.'
  },
  {
    id: 'bq-216',
    question: 'What tore from top to bottom when Jesus died?',
    acceptedAnswers: ['the temple curtain', 'temple curtain', 'curtain of the temple', 'the veil', 'the temple veil', 'veil of the temple'],
    displayAnswer: 'The temple curtain',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 27:51',
    explanation: 'At that moment the curtain of the temple was torn in two from top to bottom.'
  },
  {
    id: 'bq-217',
    question: 'What sealed the tomb of Jesus?',
    acceptedAnswers: ['a large stone', 'a stone', 'large stone', 'stone', 'a great stone'],
    displayAnswer: 'A large stone',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 27:60',
    explanation: 'Joseph rolled a big stone in front of the entrance to the tomb and went away.'
  },
  {
    id: 'bq-218',
    question: 'Who told the women at the tomb that Jesus had risen?',
    acceptedAnswers: ['an angel', 'angel', 'two angels', 'an angel of the lord'],
    displayAnswer: 'An angel',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 28:5-6',
    explanation: 'The angel said to the women, "Do not be afraid, for I know that you are looking for Jesus, who was crucified. He is not here; he has risen."'
  },
  {
    id: 'bq-219',
    question: 'To whom did Jesus say, "Feed my sheep"?',
    acceptedAnswers: ['peter', 'simon peter'],
    displayAnswer: 'Peter',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'John 21:17',
    explanation: 'Jesus said to Peter, "Feed my sheep."'
  },
  {
    id: 'bq-220',
    question: 'Who wrote the letters to the Corinthians?',
    acceptedAnswers: ['paul', 'apostle paul', 'saint paul'],
    displayAnswer: 'Paul',
    category: 'New Testament',
    difficulty: 'easy',
    verse: '1 Corinthians 1:1',
    explanation: 'Paul, called to be an apostle of Christ Jesus by the will of God.'
  },
  {
    id: 'bq-221',
    question: 'Which book is known as the "love chapter"?',
    acceptedAnswers: ['1 corinthians 13', 'first corinthians 13', '1 cor 13', '1st corinthians 13'],
    displayAnswer: '1 Corinthians 13',
    category: 'New Testament',
    difficulty: 'easy',
    verse: '1 Corinthians 13',
    explanation: 'Love is patient, love is kind. It does not envy, it does not boast, it is not proud.'
  },
  {
    id: 'bq-222',
    question: 'What is the fruit of the Spirit listed first in Galatians?',
    acceptedAnswers: ['love'],
    displayAnswer: 'Love',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Galatians 5:22',
    explanation: 'But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness...'
  },
  {
    id: 'bq-223',
    question: 'What piece of armour represents salvation?',
    acceptedAnswers: ['the helmet', 'helmet', 'helmet of salvation'],
    displayAnswer: 'The helmet',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Ephesians 6:17',
    explanation: 'Take the helmet of salvation and the sword of the Spirit, which is the word of God.'
  },
  {
    id: 'bq-224',
    question: 'What piece of armour represents truth?',
    acceptedAnswers: ['the belt', 'belt', 'belt of truth', 'the belt of truth'],
    displayAnswer: 'The belt',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Ephesians 6:14',
    explanation: 'Stand firm then, with the belt of truth buckled around your waist.'
  },
  {
    id: 'bq-225',
    question: "Who was Paul's young protégé and travelling companion?",
    acceptedAnswers: ['timothy', 'saint timothy'],
    displayAnswer: 'Timothy',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: '1 Timothy 1:2',
    explanation: 'To Timothy my true son in the faith: Grace, mercy and peace from God the Father and Christ Jesus our Lord.'
  },
  {
    id: 'bq-226',
    question: 'Which New Testament book is a letter written to Hebrew Christians?',
    acceptedAnswers: ['hebrews', 'the book of hebrews', 'epistle to the hebrews'],
    displayAnswer: 'Hebrews',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Book of Hebrews',
    explanation: 'The Epistle to the Hebrews demonstrates the supremacy and fulfillment of Christ over the Old Covenant.'
  },
  {
    id: 'bq-227',
    question: 'According to James, faith without works is what?',
    acceptedAnswers: ['dead', '"dead"', 'dead.'],
    displayAnswer: 'Dead',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'James 2:26',
    explanation: 'As the body without the spirit is dead, so faith without deeds is dead.'
  },
  {
    id: 'bq-228',
    question: 'In Revelation, how many churches are addressed?',
    acceptedAnswers: ['seven', '7', '7 churches', 'seven churches'],
    displayAnswer: 'Seven',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Revelation 1:11',
    explanation: 'Write on a scroll what you see and send it to the seven churches in Asia.'
  },
  {
    id: 'bq-229',
    question: 'In Revelation, who rides the white horse?',
    acceptedAnswers: ['a conqueror (or christ)', 'christ', 'jesus', 'jesus christ', 'a conqueror', 'the conqueror'],
    displayAnswer: 'A conqueror (or Christ)',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Revelation 6:2 / Revelation 19:11',
    explanation: 'I looked, and there before me was a white horse! Its rider held a bow, and he was given a crown... In Revelation 19, Christ is Faithful and True.'
  },
  {
    id: 'bq-230',
    question: 'What is the new city coming down from heaven called?',
    acceptedAnswers: ['the new jerusalem', 'new jerusalem', 'holy city'],
    displayAnswer: 'The New Jerusalem',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Revelation 21:2',
    explanation: 'I saw the Holy City, the new Jerusalem, coming down out of heaven from God.'
  },
  {
    id: 'bq-231',
    question: 'What are the streets of the New Jerusalem made of?',
    acceptedAnswers: ['gold', 'pure gold', 'transparent gold'],
    displayAnswer: 'Gold',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Revelation 21:21',
    explanation: 'The great street of the city was of gold, as pure as transparent glass.'
  },
  {
    id: 'bq-232',
    question: 'What is there no more of in the New Jerusalem?',
    acceptedAnswers: ['death, crying, or pain', 'death crying or pain', 'death pain tears', 'death', 'crying', 'pain', 'tears', 'no more death'],
    displayAnswer: 'Death, crying, or pain',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Revelation 21:4',
    explanation: 'He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain.'
  },
  {
    id: 'bq-233',
    question: 'Who is the Alpha and the Omega?',
    acceptedAnswers: ['jesus (god)', 'jesus', 'god', 'jesus christ', 'the lord', 'the lord god'],
    displayAnswer: 'Jesus (God)',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Revelation 22:13',
    explanation: 'I am the Alpha and the Omega, the First and the Last, the Beginning and the End.'
  },
  {
    id: 'bq-234',
    question: 'What kind of bird did Noah send out first from the ark?',
    acceptedAnswers: ['a raven', 'raven', 'the raven'],
    displayAnswer: 'A raven',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 8:7',
    explanation: 'Noah sent out a raven, and it kept flying back and forth until the water had dried up from the earth.'
  },
  {
    id: 'bq-235',
    question: 'What did Moses use to cover his face because it shone so brightly?',
    acceptedAnswers: ['a veil', 'veil', 'a cloth'],
    displayAnswer: 'A veil',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 34:33',
    explanation: 'When Moses finished speaking to them, he put a veil over his face.'
  },
  {
    id: 'bq-236',
    question: 'Who broke the first set of the Ten Commandments?',
    acceptedAnswers: ['moses'],
    displayAnswer: 'Moses',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Exodus 32:19',
    explanation: 'When Moses approached the camp and saw the calf and the dancing, his anger burned and he threw the tablets out of his hands, breaking them.'
  },
  {
    id: 'bq-237',
    question: 'What was the portable sanctuary called that the Israelites carried in the desert?',
    acceptedAnswers: ['the tabernacle', 'tabernacle', 'tent of meeting'],
    displayAnswer: 'The Tabernacle',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 25:8-9',
    explanation: 'Have them make a sanctuary for me, and I will dwell among them. Make this tabernacle and all its furnishings.'
  },
  {
    id: 'bq-238',
    question: 'Which river was Moses placed in as a baby?',
    acceptedAnswers: ['the nile', 'nile', 'nile river', 'river nile'],
    displayAnswer: 'The Nile',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Exodus 2:3',
    explanation: 'She placed the child in the basket and put it among the reeds along the bank of the Nile.'
  },
  {
    id: 'bq-239',
    question: 'What was the second plague on Egypt?',
    acceptedAnswers: ['frogs', 'plague of frogs'],
    displayAnswer: 'Frogs',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Exodus 8:2',
    explanation: 'If you refuse to let them go, I will send a plague of frogs on your whole country.'
  },
  {
    id: 'bq-240',
    question: 'Who was the mother of Joseph and Benjamin?',
    acceptedAnswers: ['rachel'],
    displayAnswer: 'Rachel',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 35:24',
    explanation: 'The sons of Rachel: Joseph and Benjamin.'
  },
  {
    id: 'bq-241',
    question: 'What was the name of the woman who betrayed Samson?',
    acceptedAnswers: ['delilah'],
    displayAnswer: 'Delilah',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Judges 16:4',
    explanation: 'Some time later, he fell in love with a woman in the Valley of Sorek whose name was Delilah.'
  },
  {
    id: 'bq-242',
    question: 'Where did David hit Goliath with the stone?',
    acceptedAnswers: ['in the forehead', 'forehead', 'his forehead'],
    displayAnswer: 'In the forehead',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: '1 Samuel 17:49',
    explanation: 'David slung it and struck the Philistine on the forehead. The stone sank into his forehead, and he fell facedown.'
  },
  {
    id: 'bq-243',
    question: "What did David cut off from Saul's robe in the cave?",
    acceptedAnswers: ['the corner', 'corner', 'hem', 'a piece', 'corner of his robe', 'a piece of his robe'],
    displayAnswer: 'The corner (or hem / piece)',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: '1 Samuel 24:4',
    explanation: 'Then David crept up unnoticed and cut off a corner of Saul’s robe.'
  },
  {
    id: 'bq-244',
    question: 'How many wives did King Solomon have?',
    acceptedAnswers: ['700', 'seven hundred', '700 wives'],
    displayAnswer: '700',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: '1 Kings 11:3',
    explanation: 'He had seven hundred wives of royal birth and three hundred concubines.'
  },
  {
    id: 'bq-245',
    question: 'What was the name of the prophet who anointed both Saul and David?',
    acceptedAnswers: ['samuel', 'prophet samuel'],
    displayAnswer: 'Samuel',
    category: 'Prophets',
    difficulty: 'easy',
    verse: '1 Samuel 10:1 / 1 Samuel 16:13',
    explanation: 'Samuel took the horn of oil and anointed David in the presence of his brothers.'
  },
  {
    id: 'bq-247',
    question: 'What kind of birds fed Elijah by the brook Cherith?',
    acceptedAnswers: ['ravens', 'raven'],
    displayAnswer: 'Ravens',
    category: 'Miracles',
    difficulty: 'easy',
    verse: '1 Kings 17:6',
    explanation: 'The ravens brought him bread and meat in the morning and bread and meat in the evening.'
  },
  {
    id: 'bq-248',
    question: 'In which book of the Bible do we read about the valley of dry bones?',
    acceptedAnswers: ['ezekiel', 'book of ezekiel'],
    displayAnswer: 'Ezekiel',
    category: 'Prophets',
    difficulty: 'easy',
    verse: 'Ezekiel 37:1-10',
    explanation: 'The hand of the LORD was on me, and he brought me out by the Spirit of the LORD and set me in the middle of a valley; it was full of bones.'
  },
  {
    id: 'bq-249',
    question: 'What queen was deposed to make way for Esther?',
    acceptedAnswers: ['vashti', 'queen vashti'],
    displayAnswer: 'Vashti',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Esther 1:19',
    explanation: 'Let the king give her royal position to someone else who is better than Queen Vashti.'
  },
  {
    id: 'bq-250',
    question: 'In what city did Jesus turn water into wine?',
    acceptedAnswers: ['cana', 'cana of galilee', 'cana in galilee'],
    displayAnswer: 'Cana',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'John 2:1-11',
    explanation: 'On the third day a wedding took place at Cana in Galilee.'
  }
];

const P6: LegacyQ[] = [
  {
    id: 'bq-251',
    question: 'How many water jars did Jesus use when turning water into wine?',
    acceptedAnswers: ['six', '6', '6 jars', 'six stone jars', '6 stone water jars'],
    displayAnswer: 'Six',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'John 2:6',
    explanation: 'Nearby stood six stone water jars, the kind used by the Jews for ceremonial washing.'
  },
  {
    id: 'bq-252',
    question: 'What did the crowd wave when Jesus entered Jerusalem?',
    acceptedAnswers: ['palm branches', 'palms', 'palm trees', 'branches of palm trees'],
    displayAnswer: 'Palm branches',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'John 12:13',
    explanation: 'They took palm branches and went out to meet him, shouting, "Hosanna! Blessed is he who comes in the name of the Lord!"'
  },
  {
    id: 'bq-253',
    question: 'What did Jesus call the temple when people were selling goods there?',
    acceptedAnswers: ['a den of thieves', 'den of thieves', 'den of robbers', 'a den of robbers', 'house of merchandise'],
    displayAnswer: 'A den of thieves (or robbers)',
    category: 'New Testament',
    difficulty: 'easy',
    verse: 'Matthew 21:13',
    explanation: '"It is written," he said to them, "My house will be called a house of prayer, but you are making it a den of robbers."'
  },
  {
    id: 'bq-254',
    question: 'Who said, "Am I my brother\'s keeper?"',
    acceptedAnswers: ['cain'],
    displayAnswer: 'Cain',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 4:9',
    explanation: 'Then the LORD said to Cain, "Where is your brother Abel?" "I don’t know," he replied. "Am I my brother’s keeper?"'
  },
  {
    id: 'bq-255',
    question: 'Who was known as the father of many nations?',
    acceptedAnswers: ['abraham', 'abram'],
    displayAnswer: 'Abraham',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 17:5',
    explanation: 'No longer will you be called Abram; your name will be Abraham, for I have made you a father of many nations.'
  },
  {
    id: 'bq-256',
    question: 'How old was Abraham when Isaac was born?',
    acceptedAnswers: ['100', 'one hundred', '100 years old', 'a hundred'],
    displayAnswer: '100',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 21:5',
    explanation: 'Abraham was a hundred years old when his son Isaac was born to him.'
  },
  {
    id: 'bq-257',
    question: 'How old was Sarah when Isaac was born?',
    acceptedAnswers: ['90', 'ninety', '90 years old'],
    displayAnswer: '90',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 17:17',
    explanation: 'Abraham laughed and said to himself, "Will a son be born to a man a hundred years old? Will Sarah bear a child at the age of ninety?"'
  },
  {
    id: 'bq-258',
    question: 'What did Jacob give to Esau in exchange for his birthright?',
    acceptedAnswers: ['lentil stew', 'stew', 'lentil soup', 'bread and stew', 'bread and lentil stew', 'bowl of stew', 'a bowl of stew'],
    displayAnswer: 'Lentil stew (or bread and stew)',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 25:34',
    explanation: 'Then Jacob gave Esau some bread and some lentil stew. He ate and drank, and then got up and left.'
  },
  {
    id: 'bq-259',
    question: 'What did Jacob see reaching into heaven in a dream?',
    acceptedAnswers: ['a ladder', 'ladder', 'a stairway', 'stairway', 'jacobs ladder', "jacob's ladder"],
    displayAnswer: 'A ladder (or stairway)',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 28:12',
    explanation: 'He had a dream in which he saw a stairway resting on the earth, with its top reaching to heaven, and the angels of God were ascending and descending on it.'
  },
  {
    id: 'bq-260',
    question: 'What was the name of the place where Jacob had his dream of the ladder?',
    acceptedAnswers: ['bethel', 'luz'],
    displayAnswer: 'Bethel',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 28:19',
    explanation: 'He called that place Bethel, though the city used to be called Luz.'
  },
  {
    id: 'bq-261',
    question: 'Who was the youngest son of Jacob?',
    acceptedAnswers: ['benjamin'],
    displayAnswer: 'Benjamin',
    category: 'People of the Bible',
    difficulty: 'easy',
    verse: 'Genesis 35:18',
    explanation: 'As she breathed her last—for she was dying—she named him Ben-Oni. But his father named him Benjamin.'
  },
  {
    id: 'bq-262',
    question: 'What did Pharaoh dream about that meant seven years of famine?',
    acceptedAnswers: ['seven thin cows eating seven fat cows', '7 thin cows eating 7 fat cows', 'seven thin cows', 'seven gaunt cows', 'thin cows eating fat cows', 'thin cows'],
    displayAnswer: 'Seven thin cows eating seven fat cows (and thin heads of grain)',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Genesis 41:1-4',
    explanation: 'Seven other cows, ugly and gaunt, came up out of the Nile... and the cows that were ugly and gaunt ate up the seven sleek, fat cows.'
  },
  {
    id: 'bq-263',
    question: 'What was the third plague on Egypt?',
    acceptedAnswers: ['gnats', 'lice', 'gnats or lice', 'plague of gnats'],
    displayAnswer: 'Gnats (or lice)',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Exodus 8:16-17',
    explanation: 'Aaron stretched out his hand with his staff and struck the dust of the ground, and gnats came on people and animals.'
  },
  {
    id: 'bq-264',
    question: 'What was the ninth plague on Egypt?',
    acceptedAnswers: ['darkness', 'plague of darkness', 'thick darkness', 'total darkness'],
    displayAnswer: 'Darkness',
    category: 'Miracles',
    difficulty: 'easy',
    verse: 'Exodus 10:21-22',
    explanation: 'So Moses stretched out his hand toward the sky, and total darkness covered all Egypt for three days.'
  },
  {
    id: 'bq-265',
    question: 'What was inside the Ark of the Covenant?',
    acceptedAnswers: ['the ten commandments, aaron\'s rod, and a jar of manna', 'ten commandments, aarons rod, and manna', 'ten commandments', 'the ten commandments', 'tables of the covenant', 'stone tablets, rod of aaron, and manna', 'stone tablets'],
    displayAnswer: "The Ten Commandments (stone tablets), Aaron's rod, and a jar of manna",
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Hebrews 9:4',
    explanation: 'This ark contained the gold jar of manna, Aaron’s staff that had budded, and the stone tablets of the covenant.'
  },
  {
    id: 'bq-266',
    question: 'How many days did the spies explore the land of Canaan?',
    acceptedAnswers: ['40', 'forty', '40 days', 'forty days'],
    displayAnswer: '40',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Numbers 13:25',
    explanation: 'At the end of forty days they returned from exploring the land.'
  },
  {
    id: 'bq-267',
    question: 'What was the name of the Philistine god whose temple Samson destroyed?',
    acceptedAnswers: ['dagon'],
    displayAnswer: 'Dagon',
    category: 'Old Testament',
    difficulty: 'easy',
    verse: 'Judges 16:23',
    explanation: 'Now the rulers of the Philistines assembled to offer a great sacrifice to Dagon their god and to celebrate.'
  }
];

const FAMOUS =
  /first book|last book|first man|first woman|garden of eden|noah|david and goliath|red sea|jesus born|bethlehem|twelve disciple|judas|ten commandment|^who was the first|what is the first|where was jesus born|mary|adam and eve/i;
const TRICK =
  /how many|what was the name|which king|what tribe|how old|how long|what wood|what color|whose|what mountain|what city|what did .* use|which psalm|which gospel|which letter|which church|how many years|how many days|how many verses/i;
const OBSCURE =
  /dagon|eutychus|methuselah|melchizedek|zerubbabel|artaxerxes|jehoshaphat|habakkuk|obadiah|philemon|onesimus|huldah|jael|ehud|agur|lemuel|malchus|carpus|publius|hadassah|anathoth|tekoa|lo-ruhamah|boanerges|didymus|akeldama|cenchreae/i;

function inferDifficulty(q: LegacyQ): string {
  if (q.difficulty && q.difficulty !== "easy") return q.difficulty;
  const blob = `${q.question} ${q.displayAnswer} ${q.verse ?? ""}`;
  if (OBSCURE.test(blob)) return "insane";
  if (FAMOUS.test(blob) && !TRICK.test(q.question)) return "easy";
  if (TRICK.test(q.question)) return "hard";
  return "medium";
}

const ALL: LegacyQ[] = [...P1, ...P2, ...P3, ...P4, ...P5, ...P6, ...TRIVIA_HARD];

function uniq(arr: string[]) {
  const s = new Set<string>();
  const out: string[] = [];
  for (const a of arr) {
    const k = a.toLowerCase();
    if (!s.has(k)) { s.add(k); out.push(a); }
  }
  return out;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const byCat = new Map<string, string[]>();
for (const q of ALL) {
  const list = byCat.get(q.category) || [];
  list.push(q.displayAnswer);
  byCat.set(q.category, list);
}

export const SCRIPTURE_TRIVIA: TriviaItem[] = ALL.map((q) => {
  const extra = "choices" in q ? (q as { choices?: string[] }).choices : undefined;
  const pool = uniq((byCat.get(q.category) || []).filter((a) => a.toLowerCase() !== q.displayAnswer.toLowerCase()));
  const distractors = shuffle(pool).slice(0, 3);
  while (distractors.length < 3) distractors.push(`Not ${q.displayAnswer}`);
  return {
    id: q.id,
    question: q.question,
    answer: q.displayAnswer,
    accepted: q.acceptedAnswers,
    category: q.category,
    difficulty: inferDifficulty(q),
    verse: q.verse,
    explanation: q.explanation,
    choices: extra && extra.length >= 4 ? shuffle(extra) : shuffle([q.displayAnswer, ...distractors.slice(0, 3)]),
  };
});

export const TRIVIA_CATEGORIES = uniq(SCRIPTURE_TRIVIA.map((q) => q.category));
