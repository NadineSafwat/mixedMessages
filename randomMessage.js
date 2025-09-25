// List og subjects
const subjects = [
  'The lonely gnome',
  'A flock of pigeons in tiny hats',
  'The last T-Rex on Earth',
  'My neighbor\'s cat',
  'A sentient teapot',
  'The philosophical squirrel',
  'Three raccoons in a trench coat',
  'The retired superhero',
  'A mysterious stranger with a briefcase',
  'The town\'s librarian',
  'A nervous robot vacuum',
  'The overly-enthusiastic wizard',
  'A group of confused tourists',
  'The ghost from the attic',
  'A particularly grumpy garden flamingo',
];

// List of actions
const actions = [
  'unexpectedly discovered',
  'is secretly planning',
  'passionately sang a song about',
  'will cautiously approach',
  'is deeply confused by',
  'always forgets',
  'frantically searched for',
  'bravely fought against',
  'solemnly swore to protect',
  'couldn\'t stop thinking about',
  'wrote a lengthy complaint regarding',
  'is now the proud owner of',
  'has decided to finally sell',
  'accidentally summoned',
  'loudly questioned the existence of',
];

// List of objects
const objects = [
  'the secret of perpetual motion.',
  'a single, forgotten french fry.',
  'the ancient conspiracy of squirrels.',
  'a slightly magical ham sandwich.',
  'the concept of Tuesdays.',
  'a portal to another dimension behind the laundromat.',
  'the last bus of the night.',
  'an army of rubber ducks.',
  'the true meaning of friendship.',
  'a mountain of glitter.',
  'the town\'s most prized turnip.',
  'the Wi-Fi password.',
  'a half-eaten bag of potato chips.',
  'the local mayor\'s toupee.',
  'an unexplainable humming noise.',
];


// A function that generate a random number
function ranNum(num) {
  return Math.floor(Math.random() * num);
};

console.log(subjects[ranNum(subjects.length)] + " " + actions[ranNum(actions.length)] + " " + objects[ranNum(objects.length)]);
