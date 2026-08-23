import type { Difficulty } from "@/lib/difficulty";

export type Parable = { title: string; summary: string; clues: string[]; difficulty: Difficulty };
export const PARABLES: Parable[] = [
  { title: "Good Samaritan", summary: "A traveler helps a wounded stranger others ignored.", clues: ["Priest", "Levite", "Samaritan", "Innkeeper"], difficulty: "easy" },
  { title: "Prodigal Son", summary: "A child wastes inheritance then comes home to a running father.", clues: ["Father", "Older brother", "Pigs", "Ring and robe"], difficulty: "easy" },
  { title: "Lost Sheep", summary: "A shepherd leaves ninety-nine to find one.", clues: ["Shepherd", "Ninety-nine", "Celebration", "Wilderness"], difficulty: "easy" },
  { title: "Lost Coin", summary: "A woman sweeps the house to find one silver coin.", clues: ["Lamp", "Sweeping", "Friends rejoice", "Ten coins"], difficulty: "easy" },
  { title: "Sower", summary: "Seed falls on different soils with different results.", clues: ["Path", "Rocks", "Thorns", "Good soil"], difficulty: "easy" },
  { title: "Mustard Seed", summary: "Tiny seed grows into a tree for birds.", clues: ["Small start", "Big growth", "Kingdom", "Birds nest"], difficulty: "easy" },
  { title: "Yeast / Leaven", summary: "A little yeast works through the whole dough.", clues: ["Woman", "Flour", "Hidden growth", "Kingdom"], difficulty: "easy" },
  { title: "Hidden Treasure", summary: "Someone sells all to buy a field with treasure.", clues: ["Field", "Joy", "Sell all", "Treasure"], difficulty: "easy" },
  { title: "Pearl of Great Price", summary: "A merchant sells everything for one pearl.", clues: ["Merchant", "Pearls", "Great value", "Sell all"], difficulty: "easy" },
  { title: "Wise & Foolish Builders", summary: "House on rock stands; sand falls in storm.", clues: ["Rock", "Sand", "Storm", "Obedience"], difficulty: "easy" },
  { title: "Workers in the Vineyard", summary: "Late workers get the same wage\u2014grace offends fairness.", clues: ["Landowner", "Denarius", "Grumbling", "Generosity"], difficulty: "easy" },
  { title: "Wedding Banquet", summary: "Invited guests refuse; others are welcomed in.", clues: ["King", "Invitation", "Streets", "Wedding clothes"], difficulty: "medium" },
  { title: "Ten Virgins", summary: "Five ready with oil; five unprepared miss the groom.", clues: ["Lamps", "Oil", "Bridegroom", "Midnight"], difficulty: "easy" },
  { title: "Talents", summary: "Servants entrusted with money; faithfulness rewarded.", clues: ["Master", "5 talents", "1 talent buried", "Well done"], difficulty: "easy" },
  { title: "Sheep and Goats", summary: "Serving the least is serving the King.", clues: ["Hungry", "Stranger", "Sick", "Prison"], difficulty: "easy" },
  { title: "Rich Fool", summary: "Bigger barns, sudden loss\u2014rich toward God matters.", clues: ["Crops", "Barns", "Soul required", "Generosity"], difficulty: "easy" },
  { title: "Persistent Widow", summary: "Keep asking; even an unjust judge responds.", clues: ["Widow", "Judge", "Justice", "Persistence"], difficulty: "easy" },
  { title: "Pharisee & Tax Collector", summary: "Humble prayer justified; pride is not.", clues: ["Temple", "I thank you\u2026", "Have mercy", "Humility"], difficulty: "medium" },
  { title: "Friend at Midnight", summary: "Ask boldly for bread for a guest.", clues: ["Midnight", "Loaves", "Shameless ask", "Hospitality"], difficulty: "hard" },
  { title: "Two Sons", summary: "One says yes but doesn't go; one says no then obeys.", clues: ["Vineyard", "Obedience", "Repentance", "Words vs deeds"], difficulty: "easy" },
  { title: "Unforgiving Servant", summary: "Forgiven much, refuses to forgive little.", clues: ["King", "Debt", "Choke", "Forgive as forgiven"], difficulty: "easy" },
  { title: "Net of Fish", summary: "Kingdom like a net gathering all kinds; sorting comes.", clues: ["Net", "Good fish", "Bad fish", "End of age"], difficulty: "medium" },
  { title: "Growing Seed", summary: "Seed grows while farmer sleeps\u2014God gives growth.", clues: ["Scatter", "Night and day", "Harvest", "Mystery"], difficulty: "hard" },
  { title: "Fig Tree", summary: "Learn the season; stay awake.", clues: ["Leaves", "Summer near", "Watch", "Generation"], difficulty: "hard" },

  { title: "Good Samaritan", summary: "Mercy crosses the road the religious walked past.", clues: ["Jericho road", "Two silver coins", "Neighbor question"], difficulty: "medium" },
  { title: "Good Samaritan", summary: "A half-dead man, a detour of compassion, an open tab at the inn.", clues: ["Went down from Jerusalem", "Whatever more you spend"], difficulty: "insane" },

  { title: "Prodigal Son", summary: "Homecoming feast while the older brother stays in the field.", clues: ["Fatted calf", "This son was dead"], difficulty: "medium" },
  { title: "Prodigal Son", summary: "A robe, a ring, and sandals\u2014and music the older son hears from outside.", clues: ["Give me my share", "Your brother was lost"], difficulty: "insane" },

  { title: "Lost Sheep", summary: "Heaven throws a party over one sinner who turns around.", clues: ["Leaves the ninety-nine", "Rejoice with me"], difficulty: "medium" },
  { title: "Lost Coin", summary: "Nine are safe; the tenth sends her to the broom.", clues: ["Drachma", "Light a lamp"], difficulty: "medium" },

  { title: "Sower", summary: "Birds, sun, thorns, and a crop that multiplies.", clues: ["Devil snatches", "Thirty sixty a hundred"], difficulty: "medium" },
  { title: "Sower", summary: "Some seed never even starts; some starts and withers.", clues: ["Wayside", "Deceitfulness of wealth"], difficulty: "insane" },

  { title: "Mustard Seed", summary: "Smallest garden seed becomes shade for birds.", clues: ["Smallest of seeds", "Largest of garden plants"], difficulty: "medium" },

  { title: "Yeast / Leaven", summary: "Hidden in three measures of flour until all is leavened.", clues: ["Three measures", "Until it was all leavened"], difficulty: "hard" },
  { title: "Yeast / Leaven", summary: "A woman hides a little culture and the whole batch rises.", clues: ["Mixed into fifty pounds of flour"], difficulty: "insane" },

  { title: "Hidden Treasure", summary: "Joy, not grim duty, sells everything for the field.", clues: ["In his joy he went"], difficulty: "hard" },
  { title: "Pearl of Great Price", summary: "A dealer who already owns many pearls wants only one.", clues: ["Looking for fine pearls", "Sold everything he had"], difficulty: "hard" },

  { title: "Wise & Foolish Builders", summary: "Hearing without doing is sand under a house.", clues: ["Rain came down", "Floods rose"], difficulty: "medium" },

  { title: "Workers in the Vineyard", summary: "The last hired at the eleventh hour get a full day's pay.", clues: ["Eleventh hour", "Are you envious because I am generous?"], difficulty: "hard" },
  { title: "Workers in the Vineyard", summary: "First workers assumed more; the owner calls them friends and pays last-first.", clues: ["Why do you stand idle?", "I will give you whatever is right"], difficulty: "insane" },

  { title: "Wedding Banquet", summary: "Those first invited make light of it; the hall fills from the streets.", clues: ["Oxen and fattened cattle", "Both good and bad"], difficulty: "hard" },
  { title: "Wedding Banquet", summary: "A guest without wedding clothes is thrown into outer darkness.", clues: ["Friend, how did you get in?", "Many are invited, few are chosen"], difficulty: "insane" },

  { title: "Ten Virgins", summary: "The sellers are still open when the cry goes up\u2014too late for five.", clues: ["Give us some of your oil", "I do not know you"], difficulty: "medium" },

  { title: "Talents", summary: "The one-talent servant calls the master a hard man and hides the gift.", clues: ["Wicked, lazy servant", "You reap where you have not sown"], difficulty: "medium" },

  { title: "Sheep and Goats", summary: "The King lists hunger, thirst, stranger, naked, sick, prison.", clues: ["When did we see you?", "The least of these brothers"], difficulty: "medium" },

  { title: "Rich Fool", summary: "Soul, you have ample goods\u2014eat, drink, be merry.", clues: ["This very night", "Who will get what you have prepared?"], difficulty: "hard" },
  { title: "Rich Fool", summary: "The ground produced so well he talked only to himself.", clues: ["What shall I do?", "Not rich toward God"], difficulty: "insane" },

  { title: "Persistent Widow", summary: "An unjust judge who neither feared God nor cared about people finally acts.", clues: ["Though I don't fear God", "Wear me out"], difficulty: "hard" },
  { title: "Persistent Widow", summary: "If a bad judge yields, how much more will God hear his chosen ones.", clues: ["Will he keep putting them off?", "When the Son of Man comes"], difficulty: "insane" },

  { title: "Pharisee & Tax Collector", summary: "One lists his fasting; the other will not even look up.", clues: ["I fast twice a week", "Went home justified"], difficulty: "hard" },
  { title: "Pharisee & Tax Collector", summary: "Standing by himself versus beating his breast at a distance.", clues: ["God, I thank you that I am not like", "Be merciful to me, a sinner"], difficulty: "insane" },

  { title: "Friend at Midnight", summary: "Three loaves, a locked door, and shameless persistence.", clues: ["Do not bother me", "Because of his shameless audacity"], difficulty: "insane" },
  { title: "Friend at Midnight", summary: "A traveling guest arrives after the household is in bed.", clues: ["My children are with me in bed", "Ask, seek, knock nearby"], difficulty: "medium" },

  { title: "Two Sons", summary: "Tax collectors and prostitutes go into the kingdom ahead of the yes-sayers.", clues: ["Which of the two did the will?", "John's baptism"], difficulty: "hard" },

  { title: "Unforgiving Servant", summary: "Ten thousand talents wiped; a hundred denarii choke-held.", clues: ["Ten thousand talents", "A hundred silver coins"], difficulty: "hard" },
  { title: "Unforgiving Servant", summary: "Fellow servants are distressed and report him to the king.", clues: ["Seized him and began to choke", "Torturers until he should pay"], difficulty: "insane" },

  { title: "Net of Fish", summary: "Angels sort the catch at the end of the age.", clues: ["Sat down and collected the good", "Furnace of fire"], difficulty: "hard" },
  { title: "Net of Fish", summary: "Every kind of fish, then the beach sort.", clues: ["Cast into the lake", "Weeping and gnashing"], difficulty: "insane" },

  { title: "Growing Seed", summary: "He sleeps and rises, night and day, and the seed sprouts he knows not how.", clues: ["The earth produces by itself", "Blade, then ear, then full grain"], difficulty: "insane" },
  { title: "Growing Seed", summary: "Harvest comes when the grain is ripe\u2014sickle time.", clues: ["Puts in the sickle", "Because the harvest has come"], difficulty: "medium" },

  { title: "Fig Tree", summary: "When its branch becomes tender and puts out leaves, summer is near.", clues: ["This generation will not pass", "Heaven and earth will pass"], difficulty: "insane" },

  { title: "Barren Fig Tree", summary: "Three years, no fruit; the gardener begs one more year.", clues: ["Cut it down", "Dig around it and fertilize"], difficulty: "easy" },
  { title: "Barren Fig Tree", summary: "A vineyard fig that only uses up the soil.", clues: ["Why should it use up the ground?", "If it bears fruit next year"], difficulty: "medium" },
  { title: "Barren Fig Tree", summary: "Patience with a deadline\u2014fruit or the axe.", clues: ["Look, for three years", "If not, then cut it down"], difficulty: "hard" },

  { title: "Unjust Steward", summary: "A fired manager slashes debts so someone will take him in.", clues: ["Give an account of your management", "Eighty measures / fifty"], difficulty: "easy" },
  { title: "Unjust Steward", summary: "The master commends shrewdness, not the fraud.", clues: ["Children of this world are more shrewd", "Use worldly wealth"], difficulty: "medium" },
  { title: "Unjust Steward", summary: "Cannot serve God and money\u2014this story ends there.", clues: ["I know what I'll do", "Welcome me into their houses"], difficulty: "hard" },

  { title: "Rich Man & Lazarus", summary: "Purple and feasts at the gate; sores and dogs; then a great chasm.", clues: ["Abraham's side", "Send Lazarus to dip his finger"], difficulty: "easy" },
  { title: "Rich Man & Lazarus", summary: "Five brothers still have Moses and the Prophets.", clues: ["Even if someone rises from the dead", "They will not be convinced"], difficulty: "medium" },
  { title: "Rich Man & Lazarus", summary: "The named poor man and the unnamed rich one switch places.", clues: ["In Hades, where he was in torment", "A great chasm has been set"], difficulty: "hard" },

  { title: "Two Debtors", summary: "One owed five hundred denarii, the other fifty; both are forgiven.", clues: ["Which will love him more?", "Simon the Pharisee"], difficulty: "easy" },
  { title: "Two Debtors", summary: "Told at a dinner where a woman anoints Jesus' feet.", clues: ["I cancelled the debt of both", "He who is forgiven little loves little"], difficulty: "medium" },
  { title: "Two Debtors", summary: "The host gave no water, kiss, or oil; she did not stop.", clues: ["You did not give me water for my feet", "Her many sins have been forgiven"], difficulty: "hard" },

  { title: "Wheat and Weeds", summary: "An enemy sows weeds among the wheat; wait until harvest to sort.", clues: ["Let both grow together", "Barn vs fire"], difficulty: "easy" },
  { title: "Wheat and Weeds", summary: "Servants want to pull weeds now; the owner fears the wheat.", clues: ["An enemy did this", "Tares among the wheat"], difficulty: "medium" },
  { title: "Wheat and Weeds", summary: "The field is the world; the harvest is the close of the age.", clues: ["Sons of the kingdom / sons of the evil one", "Angels as reapers"], difficulty: "hard" },

  { title: "Wicked Tenants", summary: "Servants beaten, the son killed, the vineyard given to others.", clues: ["This is the heir", "Let us kill him"], difficulty: "easy" },
  { title: "Wicked Tenants", summary: "The stone the builders rejected; the owner will come and destroy.", clues: ["What then will the owner do?", "Cornerstone"], difficulty: "medium" },

  { title: "Lamp under a Bowl", summary: "A lamp belongs on a stand, not under a basket.", clues: ["Bushel", "Let your light shine"], difficulty: "easy" },
  { title: "Lamp under a Bowl", summary: "Nothing hidden that will not be disclosed.", clues: ["Bed or stand?", "What is whispered in the dark"], difficulty: "medium" },

  { title: "New Wine", summary: "New wine bursts old wineskins; new cloth tears the old garment.", clues: ["Wineskins", "Unshrunk cloth"], difficulty: "easy" },

  { title: "Counting the Cost", summary: "A tower half-built invites mockery; a king counts troops before war.", clues: ["Sit down and estimate", "Ten thousand vs twenty thousand"], difficulty: "medium" },
  { title: "Counting the Cost", summary: "Salt that loses its taste is thrown out\u2014discipleship is not casual.", clues: ["Cannot be my disciple", "Renounce all he has"], difficulty: "hard" },

  { title: "Great Banquet", summary: "Excuses: field, oxen, marriage. The poor fill the seats.", clues: ["I have bought a field", "Compel them to come in"], difficulty: "medium" },
  { title: "Great Banquet", summary: "The original guests will not taste the dinner.", clues: ["Five yoke of oxen", "Go out to the highways and hedges"], difficulty: "hard" },

  { title: "Faithful Servant", summary: "Blessed is that servant whom the master finds doing his job.", clues: ["Give them their food at the proper time", "He will put him in charge"], difficulty: "medium" },
];
