export const ROUTINE_MODES = [
  { id: 'toddler', label: 'Toddler Session', subtitle: 'Gentle 1.5-hour rhythm' },
  { id: 'half-day', label: 'Half-Day Preschool', subtitle: '9:00 AM – 12:00 PM sample flow' },
  { id: 'kindergarten', label: 'Kindergarten Session', subtitle: 'LKG / UKG morning discovery' },
  { id: 'extended', label: 'Extended Care Concept', subtitle: 'Full-day illustrative rhythm' },
];

export const DAILY_ROUTINES = {
  toddler: [
    { time: '9:00 AM', activity: 'Gentle Arrival & Welcome', description: 'Warm greeting alongside caregiver and settling into familiar floor mats', icon: 'HeartHandshake', color: '#FDE8DA' },
    { time: '9:15 AM', activity: 'Sensory Basket Exploration', description: 'Exploring soft fabrics, large wooden rings and picture cards', icon: 'Blocks', color: '#FFF3CC' },
    { time: '9:35 AM', activity: 'Action Songs & Rhymes', description: 'Shared clapping songs, finger plays and gentle movement', icon: 'Music', color: '#ECE8FA' },
    { time: '9:55 AM', activity: 'Snack & Handwashing', description: 'Supervised handwashing and familiar comfort snack routine', icon: 'Apple', color: '#EAF4DA' },
    { time: '10:10 AM', activity: 'Picture Books & Outdoor Breeze', description: 'Short storybook sharing and calm garden observation', icon: 'BookOpen', color: '#E8F4FB' },
    { time: '10:30 AM', activity: 'Warm Goodbye', description: 'Unhurried farewell song and tidy-up together', icon: 'Smile', color: '#FAE3E7' },
  ],
  'half-day': [
    { time: '9:00 AM', activity: 'Happy Arrival', description: 'Greeting educators and becoming comfortable in the classroom', icon: 'Sun', color: '#FFF3CC' },
    { time: '9:15 AM', activity: 'Free Discovery', description: 'Exploring suitable toys and learning materials', icon: 'Blocks', color: '#FDE8DA' },
    { time: '9:35 AM', activity: 'Circle Time', description: 'Shared greetings, songs and conversation', icon: 'Users', color: '#ECE8FA' },
    { time: '9:50 AM', activity: 'Guided Learning', description: 'Age-appropriate playful learning activity', icon: 'Shapes', color: '#E8F4FB' },
    { time: '10:20 AM', activity: 'Snack and Hygiene', description: 'Supervised hygiene and snack routine concept', icon: 'Apple', color: '#EAF4DA' },
    { time: '10:40 AM', activity: 'Outdoor Discovery', description: 'Suitable movement and outdoor play activities', icon: 'Sprout', color: '#EAF4DA' },
    { time: '11:05 AM', activity: 'Creative Time', description: 'Art, music, storytelling or imaginative play', icon: 'Palette', color: '#FDE8DA' },
    { time: '11:30 AM', activity: 'Quiet Moments', description: 'Picture books and calmer learning experiences', icon: 'BookOpen', color: '#ECE8FA' },
    { time: '11:45 AM', activity: 'Reflection and Goodbye', description: 'Organising materials and preparing for departure', icon: 'HeartHandshake', color: '#FAE3E7' },
    { time: '12:00 PM', activity: 'Parent Pickup', description: 'Illustrative supervised departure arrangements', icon: 'ShieldCheck', color: '#E8F4FB' },
  ],
  kindergarten: [
    { time: '9:00 AM', activity: 'Morning Welcome & Calendar', description: 'Weather chat, greetings in English & Tamil, and morning song', icon: 'CloudSun', color: '#FFF3CC' },
    { time: '9:20 AM', activity: 'Story & Language Discovery', description: 'Picture-book reading, sound games and conversation', icon: 'BookOpen', color: '#ECE8FA' },
    { time: '9:50 AM', activity: 'Hands-On Numeracy Play', description: 'Sorting patterns, wooden counters and shape puzzles', icon: 'Puzzle', color: '#E8F4FB' },
    { time: '10:25 AM', activity: 'Hygiene & Wholesome Snack', description: 'Handwashing routine and relaxed snack time', icon: 'Utensils', color: '#EAF4DA' },
    { time: '10:50 AM', activity: 'Garden & Movement Games', description: 'Supervised outdoor ball games, balance paths and plant care', icon: 'Trees', color: '#EAF4DA' },
    { time: '11:25 AM', activity: 'Makers Studio & Projects', description: 'Painting, clay craft, music or collaborative pretend play', icon: 'Paintbrush', color: '#FDE8DA' },
    { time: '12:05 PM', activity: 'Quiet Reading & Tidy-Up', description: 'Organising shelves and reflective circle sharing', icon: 'Star', color: '#FAE3E7' },
    { time: '12:30 PM', activity: 'Supervised Departure', description: 'Authorised handover to families with calm farewells', icon: 'ShieldCheck', color: '#E8F4FB' },
  ],
  extended: [
    { time: '9:00 AM', activity: 'Morning Preschool Session', description: 'Welcome, circle time, guided discovery, outdoor & creative play', icon: 'Sun', color: '#FFF3CC' },
    { time: '12:15 PM', activity: 'Midday Hygiene & Lunch Concept', description: 'Supervised handwashing and unhurried home-style meal routine', icon: 'Utensils', color: '#EAF4DA' },
    { time: '1:00 PM', activity: 'Quiet Reading & Rest Time', description: 'Soft storybooks, gentle music and optional cosy rest arrangements', icon: 'BookOpen', color: '#FAE3E7' },
    { time: '2:30 PM', activity: 'Afternoon Sensory & Crafts', description: 'Calm clay modelling, puzzle trays and table play', icon: 'Palette', color: '#FDE8DA' },
    { time: '3:30 PM', activity: 'Afternoon Snack & Garden Walk', description: 'Light refreshment and fresh-air outdoor movement', icon: 'Sprout', color: '#EAF4DA' },
    { time: '4:15 PM', activity: 'Story Circle & Quiet Games', description: 'Cozy group storytelling and gentle winding down', icon: 'Heart', color: '#ECE8FA' },
    { time: '5:00 PM', activity: 'Evening Pickup Window', description: 'Illustrative authorised caregiver handover', icon: 'ShieldCheck', color: '#E8F4FB' },
  ],
};

export const ROUTINE_NOTICE =
  'All schedules and timings are fictional examples. Actual routines should reflect children\'s needs, programme arrangements, staffing and appropriate care practices.';
