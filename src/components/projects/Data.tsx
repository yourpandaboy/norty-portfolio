import Image from 'next/image';
import { Image as Img } from 'lucide-react';
import { ChevronRight, Link } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

// Enhanced project content array with all projects
const PROJECT_CONTENT = [
  {
    title: 'NEUER',
    description:
      'A mobile platform connecting international talent with career opportunities in Japan. Foreigners in Japan often miss out on better jobs, not because they lack skill, but because job platforms are built Japanese-first. NEUER offers job discovery with industry, location and salary filters, a multilingual experience, a community feed from partner organizations, and real-time messaging with push notifications. Independent project, MVP currently in development.',
    techStack: [
      'Flutter',
      'Dart',
      'Firebase',
      'Firestore',
      'Cloud Functions',
      'Firebase Cloud Messaging',
      'Riverpod',
      'Bloc',
      'Layered Architecture',
    ],
    date: '2024 – Present',
    // add { name, url } entries here (or on any project) to show a Links section
    links: [] as { name: string; url: string }[],
    images: [{ src: '/upcoming.png', alt: 'NEUER app preview' }],
  },
  {
    title: 'ViV',
    description:
      'A solo-built matchmaking app using a dataset of 60,000 OkCupid profiles. Topic modeling and classification group users by what they write about themselves and match them on shared preferences. Now being rebuilt for Android: the topic model runs on the phone through a Kotlin Multiplatform engine, tested against the original Python model. The app screens are in development.',
    techStack: [
      'Kotlin',
      'Kotlin Multiplatform',
      'Android',
      'Python',
      'FastAPI',
      'Gensim',
      'Java Mallet',
      'SpaCy',
      'NLTK',
      'pyLDAvis',
      'Docker',
      'Heroku',
      'GCP',
    ],
    date: '2022 · Android rebuild 2026 – Present',
    images: [
      {
        src: '/viv-detail.png',
        alt: 'ViV for Android: pipeline from bio to match, with a concept phone screen',
      },
    ],
  },
  {
    title: 'SmackBang',
    description:
      'A team-built flight recommendation app that combines fare prediction with sentiment analysis of tweets about destination cities to suggest where to fly next.',
    techStack: [
      'Python',
      'FastAPI',
      'Scikit-learn',
      'XGBoost',
      'NLTK',
      'Pandas',
      'GCP',
      'Streamlit',
    ],
    date: '2022',
    images: [
      {
        src: '/smackbang-logo.png',
        alt: 'SmackBang logo: two travellers meeting at a midpoint on a world map',
      },
      {
        src: '/smackbang-results.png',
        alt: 'SmackBang results: destinations between Sydney and Tokyo with fares, fare predictions and destination vibe',
      },
    ],
  },
];

// Define interface for project prop
interface ProjectProps {
  title: string;
  description?: string;
  techStack?: string[];
  date?: string;
  links?: { name: string; url: string }[];
  images?: { src: string; alt: string }[];
  isClickable?: boolean;
}

const ProjectContent = ({ project }: { project: ProjectProps }) => {
  // Find the matching project data
  const projectData = PROJECT_CONTENT.find((p) => p.title === project.title);

  if (!projectData) {
    return <div>Project details not available</div>;
  }

  return (
    <div className="space-y-10">
      {/* Header section with description */}
      <div className="rounded-3xl bg-[#F5F5F7] p-8 dark:bg-[#1D1D1F]">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            <span>{projectData.date}</span>
          </div>

          <p className="text-secondary-foreground font-sans text-base leading-relaxed md:text-lg">
            {projectData.description}
          </p>

          {/* Tech stack */}
          <div className="pt-4">
            <h3 className="mb-3 text-sm tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {projectData.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Links section */}
      {projectData.links && projectData.links.length > 0 && (
        <div className="mb-24">
          <div className="px-6 mb-4 flex items-center gap-2">
            <h3 className="text-sm tracking-wide text-neutral-500 dark:text-neutral-400">
              Links
            </h3>
            <Link className="text-muted-foreground w-4" />
          </div>
          <Separator className="my-4" />
          <div className="space-y-3">
            {projectData.links.map((link, index) => (
                <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#F5F5F7] flex items-center justify-between rounded-xl p-4 transition-colors hover:bg-[#E5E5E7] dark:bg-neutral-800 dark:hover:bg-neutral-700"
                >
                <span className="font-light capitalize">{link.name}</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
            ))}
          </div>
        </div>
      )}

      {/* Images gallery */}
      {projectData.images && projectData.images.length > 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {projectData.images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-video overflow-hidden rounded-2xl"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Main data export with updated content
export const data = [
  {
    category: 'Mobile App · In Development',
    title: 'NEUER',
    src: '/neuer-card.png',
    content: <ProjectContent project={{ title: 'NEUER' }} />,
    isClickable: true,
  },
  {
    category: 'Android · Machine Learning · NLP',
    title: 'ViV',
    src: '/viv-card.png',
    content: <ProjectContent project={{ title: 'ViV' }} />,
    isClickable: true,
  },
  {
    category: 'Machine Learning · Team Project',
    title: 'SmackBang',
    src: '/smackbang-card.png',
    content: <ProjectContent project={{ title: 'SmackBang' }} />,
    isClickable: true,
  },
];
