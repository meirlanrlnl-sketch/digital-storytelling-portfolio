// The fourth argument is an editable overview. Add a fifth argument to override any defaults.
// Dates are display text. Set example: false when a topic is confirmed.
function learningWeek(week, title, category, description, updates = {}) {
  return {
    week,
    title,
    category,
    description,
    cover: 'assets/images/week-' + String(week).padStart(2, '0') + '.svg',
    date: '',
    status: 'Awaiting submission',
    example: true,
    objectives: [],
    assignment: '',
    work: '',
    tools: [],
    skills: [],
    reflection: '',
    files: [],
    videos: [],
    images: [],
    audio: [],
    externalLinks: [],
    ...updates,
  };
}

const portfolioData = {
  chapters: ['Discovering Storytelling', 'Creating Digital Narratives', 'Bringing Stories to Life'],
  categories: [
    'Written Assignments',
    'Digital Projects',
    'Video Stories',
    'Reflections',
    'Presentations',
  ],
  weeks: [
    learningWeek(
      1,
      'Introduction to Digital Storytelling',
      'Written Assignments',
      'An introduction to telling a story through words, images, and sound.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'Presentation', src: 'assets/documents/week-01/presentation.pdf' }],
      },
    ),
    learningWeek(
      2,
      'Elements of a Story',
      'Written Assignments',
      'A closer look at character, setting, conflict, and point of view.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'SSW 2', src: 'assets/documents/week-02/ssw-2.pdf' }],
      },
    ),
    learningWeek(
      3,
      'Narrative Structure',
      'Written Assignments',
      'How sequence, turning points, and resolution shape a narrative.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'SSW 3', src: 'assets/documents/week-03/ssw-3.pdf' }],
      },
    ),
    learningWeek(
      4,
      'Scriptwriting and Story Development',
      'Written Assignments',
      'From an initial story idea to a script written for the ear.',
      {
        status: 'Submitted',
        files: [
          { type: 'pdf', title: 'Seminar 4', src: 'assets/documents/week-04/seminar-4.pdf' },
          { type: 'pdf', title: 'SSW 4', src: 'assets/documents/week-04/ssw-4.pdf' },
        ],
      },
    ),
    learningWeek(
      5,
      'Storyboarding and Visual Planning',
      'Presentations',
      'Using frames and sequences to plan the visual rhythm of a story.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'SSW 5', src: 'assets/documents/week-05/ssw-5.pdf' }],
      },
    ),
    learningWeek(
      6,
      'Voice Analysis and Narration',
      'Digital Projects',
      'Listening for tone, pacing, emphasis, and the character of a voice.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'Midterm Digital Story Prototype', src: 'assets/documents/week-06/midterm-digital-story-prototype.pdf' }],
        videos: [{ type: 'mp4', title: 'Digital Story', src: 'assets/videos/week-06-storytelling.mp4' }],
      },
    ),
    learningWeek(
      7,
      'One Text, Three Emotions',
      'Digital Projects',
      'Exploring how three different readings change the meaning of one text.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'SSW 7', src: 'assets/documents/week-07/ssw-7.pdf' }],
      },
    ),
    learningWeek(
      8,
      'Script Adaptation',
      'Written Assignments',
      'Reworking a script for a new audience, purpose, or medium.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'Interactive Story Design', src: 'assets/documents/week-08/interactive-story-design.pdf' }],
      },
    ),
    learningWeek(
      9,
      'Audio Recording and Sound Design',
      'Digital Projects',
      'Combining voice, ambient sounds, and silence into a soundscape.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'SSW 9', src: 'assets/documents/week-09/ssw-9.pdf' }],
      },
    ),
    learningWeek(
      10,
      'Peer Feedback and Improvement',
      'Reflections',
      'Considering how a second listener can guide a revision.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'SSW 10', src: 'assets/documents/week-10/ssw-10.pdf' }],
      },
    ),
    learningWeek(
      11,
      'Visual Storytelling Techniques',
      'Video Stories',
      'How framing, composition, and cuts influence what a viewer notices.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'SSW 11', src: 'assets/documents/week-11/ssw-11.pdf' }],
      },
    ),
    learningWeek(
      12,
      'Interactive Digital Storytelling',
      'Digital Projects',
      'Designing choices that let a reader shape a narrative.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'SSW 12', src: 'assets/documents/week-12/ssw-12.pdf' }],
      },
    ),
    learningWeek(
      13,
      'AI-Assisted Digital Storytelling Experiment',
      'Digital Projects',
      'Examining the creative decisions involved in using AI in a story.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'SSW 13', src: 'assets/documents/week-13/ssw-13.pdf' }],
      },
    ),
    learningWeek(
      14,
      'Final Project: Production Stage',
      'Video Stories',
      'Bringing the script, visuals, narration, and edit into one production.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'Prototype Evaluation and Revision', src: 'assets/documents/week-14/prototype-evaluation-and-revision.pdf' }],
      },
    ),
    learningWeek(
      15,
      'Final Portfolio and Critical Reflection',
      'Reflections',
      'Revisiting the course archive and reflecting on the creative process.',
      {
        status: 'Submitted',
        files: [{ type: 'pdf', title: 'My Development as a Digital Storyteller', src: 'assets/documents/week-15/my-development-as-a-digital-storyteller.pdf' }],
      },
    ),
  ],
  profile: {
    photo: 'assets/images/meirlan-portrait.png',
    photoAlt: 'Zhambylkhan Meirlan',
    skills: [
      'Digital Storytelling',
      'Creative Writing',
      'Multimedia Production',
      'Video Editing',
      'Storyboarding',
      'AI-Assisted Content Creation',
      'English Language Teaching',
      'Educational Technology',
    ],
  },
  finalProject: {
    title: '',
    description: '',
    targetLearners: '',
    cefr: '',
    objectives: [],
    targetLanguage: '',
    finalScript: '',
    storyboard: [],
    platform: '',
    responsibilities: '',
    videos: [{ type: 'mp4', title: 'Final Project', src: 'assets/videos/final-project.mp4' }],
    files: [],
    reflection: '',
    externalLinks: [],
  },
  journal: [
    { title: 'What I Learned', text: '' },
    { title: 'Challenges I Faced', text: '' },
    { title: 'How My Creativity Developed', text: '' },
    { title: 'How Technology Supported My Learning', text: '' },
    { title: 'Digital Storytelling in My Future Teaching Career', text: '' },
    { title: 'My Next Steps', text: '' },
  ],
};

/*
Example only. Use this object as the FIFTH argument of one learningWeek(...) above.
Replace paths with your files. You can include several items in every collection.
{
  example: false, date: '12 October 2026', status: 'Submitted',
  objectives: ['Your confirmed learning objective'], assignment: 'The actual course instructions.',
  work: 'Paste your written assignment or a brief introduction to the submitted work.',
  tools: ['Your recording tool'], skills: ['Narration'], reflection: 'Your own reflection.',
  files: [
    { type: 'pdf', title: 'Assignment sheet', src: 'assets/documents/week-01/assignment.pdf' },
    { type: 'docx', title: 'My script', src: 'assets/documents/week-01/script.docx',
      preview: 'assets/documents/week-01/script.pdf' },
    { type: 'pptx', title: 'My presentation', src: 'assets/documents/week-01/slides.pptx' }
  ],
  videos: [
    { type: 'mp4', title: 'My film', src: 'assets/videos/my-film.mp4' },
    { type: 'youtube', title: 'My video', src: 'https://www.youtube.com/watch?v=VIDEO_ID' }
  ],
  audio: [{ title: 'My narration', src: 'assets/audio/narration.mp3' }],
  images: [
    { title: 'Storyboard', alt: 'Describe the scenes shown in this storyboard.', src: 'assets/images/board.jpg' },
    { title: 'Editing timeline', alt: 'Describe the editing timeline.', src: 'assets/images/timeline.png' }
  ],
  externalLinks: [{ title: 'Open interactive story', url: 'https://example.edu/my-story' }]
}
*/
