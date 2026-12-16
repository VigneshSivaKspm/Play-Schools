export const LEARNING_SPACES = [
  { id: 'reception', number: '01', title: 'Welcoming Reception', description: 'A conceptual calm arrival environment for children and families.' },
  { id: 'playgroup-room', number: '02', title: 'Playgroup Classroom', description: 'An illustrative child-friendly learning space with appropriate play materials.' },
  { id: 'kindergarten-room', number: '03', title: 'Kindergarten Classroom', description: 'A conceptual environment supporting group activities and early learning.' },
  { id: 'storybook-corner', number: '04', title: 'Storybook Corner', description: 'A welcoming reading nook featuring suitable picture books and soft cushions.' },
  { id: 'creative-art-studio', number: '05', title: 'Creative Art Studio', description: 'An illustrative supervised space for painting, clay and creative exploration.' },
  { id: 'building-discovery', number: '06', title: 'Building and Discovery Area', description: 'A conceptual play space featuring suitable construction blocks and wooden toys.' },
  { id: 'sensory-corner', number: '07', title: 'Sensory Learning Corner', description: 'An illustrative area for age-appropriate tactile and sensory exploration.' },
  { id: 'pretend-play-area', number: '08', title: 'Pretend Play Area', description: 'A conceptual space supporting imaginative everyday role play and storytelling.' },
  { id: 'outdoor-play-garden', number: '09', title: 'Outdoor Play Garden', description: 'An illustrative outdoor environment for supervised movement and nature discovery.' },
  { id: 'quiet-rest-area', number: '10', title: 'Quiet and Rest Area', description: 'A conceptual calmer environment supporting appropriate rest and quiet books.' },
  { id: 'hygiene-area', number: '11', title: 'Child-Friendly Hygiene Area', description: 'An illustrative space supporting supervised everyday handwashing and hygiene routines.' },
  { id: 'parent-discussion', number: '12', title: 'Parent Discussion Space', description: 'A conceptual welcoming spot for communication between families and educators.' },
];

export const FLOOR_PLAN_LOCATIONS = [
  {
    id: 'reading-corner',
    title: 'Reading Corner',
    shortLabel: 'Reading Corner',
    description:
      'A cosy cushion-lined nook bathed in soft daylight where children browse picture books and share unhurried story time.',
    activities: ['Picture-book browsing', 'Shared read-alouds', 'Puppet storytelling', 'Quiet reflection'],
    purpose: 'Encourages a joyful love of books, listening skills and calm emotional comfort.',
    color: '#DDD7F4',
    textColor: '#66548E',
    image: '/assets/images/hero/hero-reading.svg',
    alt: 'Representative demonstration image of a cosy preschool reading corner',
  },
  {
    id: 'art-studio',
    title: 'Art Studio',
    shortLabel: 'Art Studio',
    description:
      'A bright creative table zone stocked with washable paints, chunky crayons, soft clay and natural paper collage supplies.',
    activities: ['Tempera painting', 'Paper collage', 'Clay sculpting', 'Rhythm & music play'],
    purpose: 'Supports self-expression, fine motor coordination and playful colour discovery.',
    color: '#F5B28A',
    textColor: '#A64F2B',
    image: '/assets/images/creative-learning/art-studio.svg',
    alt: 'Representative demonstration image of a sunlit creative preschool art studio',
  },
  {
    id: 'play-area',
    title: 'Play Area',
    shortLabel: 'Play Area',
    description:
      'An open wooden-floor discovery zone with large building blocks, pretend-play baskets and soft movement mats.',
    activities: ['Wooden block construction', 'Pretend kitchen & market', 'Simple puzzles', 'Cooperative group games'],
    purpose: 'Builds spatial curiosity, turn-taking, imagination and friendly collaboration.',
    color: '#FFE397',
    textColor: '#826018',
    image: '/assets/images/programmes/playgroup.svg',
    alt: 'Representative demonstration image of a joyful play area with wooden building blocks',
  },
  {
    id: 'learning-classroom',
    title: 'Learning Classroom',
    shortLabel: 'Learning Classroom',
    description:
      'Low child-height birch shelves organised with Montessori-inspired sorting trays, counting beads and language cards.',
    activities: ['Object counting', 'Shape & colour sorting', 'Letter & sound games', 'Practical life trays'],
    purpose: 'Invites independent choice, focused hands-on learning and everyday numeracy awareness.',
    color: '#DCEEF8',
    textColor: '#356781',
    image: '/assets/images/montessori-inspired/wooden-shelves.svg',
    alt: 'Representative demonstration image of organised wooden learning shelves in a sunlit classroom',
  },
  {
    id: 'garden',
    title: 'Garden',
    shortLabel: 'Garden',
    description:
      'An enclosed outdoor learning garden featuring herb planter beds, shaded pathways, watering cans and natural textures.',
    activities: ['Supervised plant watering', 'Leaf & flower observation', 'Balanced pathway walking', 'Ball play'],
    purpose: 'Connects children to nature, sunshine, active movement and gentle environmental care.',
    color: '#DCECC3',
    textColor: '#294A37',
    image: '/assets/images/nature/outdoor-garden.svg',
    alt: 'Representative demonstration image of an outdoor preschool discovery garden',
  },
  {
    id: 'quiet-space',
    title: 'Quiet Space',
    shortLabel: 'Quiet Space',
    description:
      'A peaceful shaded alcove with plump pillows and soft curtains designed for resting, calming down or gentle music.',
    activities: ['Restful quiet time', 'Calm breathing rhymes', 'Soft sensory baskets', 'Unhurried settling'],
    purpose: 'Honours each child\'s energy rhythm and provides emotional reassurance throughout the day.',
    color: '#F2CDD4',
    textColor: '#984B60',
    image: '/assets/images/programmes/daycare.svg',
    alt: 'Representative demonstration image of a calm preschool quiet and rest alcove',
  },
];

export const FLOOR_PLAN_NOTICE =
  'This floor plan and all facilities are fictional educational illustrations. They do not represent an actual building, verified infrastructure, building approval or confirmed safety arrangements.';
