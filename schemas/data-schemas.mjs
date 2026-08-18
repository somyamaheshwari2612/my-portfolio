import { z } from "zod";

const sectionMetaSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
});

const relatedIdsSchema = z.array(z.string().min(1)).default([]);

const stringArraySchema = z.array(z.string());

const optionalUrlSchema = z.string();

const profileSchema = z.object({
  id: z.string().min(1),
  siteName: z.string(),
  name: z.string().min(1),
  avatarUrl: z.string().min(1),
  tagline: z.string().min(1),
  shortTagline: z.string().min(1),
  bio: z.string().min(1),
  currentFocus: z.object({
    building: z.string().min(1),
    learning: z.string().min(1),
    lookingFor: z.string().min(1),
    currentlyReading: z.string().min(1),
    currentlyWondering: z.string().min(1),
  }),
  resumeLink: z.string().min(1),
  availability: z.string().min(1),
  location: z.string().min(1),
  education: z.object({
    degree: z.string().min(1),
    status: z.string().min(1),
  }),
  heroCTA: z.object({
    primary: z.string().min(1),
    secondary: z.string().min(1),
  }),
  sectionMeta: sectionMetaSchema,
});

const projectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  tagline: z.string().min(1),
  status: z.string().min(1),
  featured: z.boolean(),
  homepagePriority: z.number(),
  startedOn: z.string().min(1),
  completedOn: z.string().min(1),
  category: stringArraySchema,
  problem: z.string().min(1),
  solution: z.string().min(1),
  description: z.string().min(1),
  whyThisProject: z.string().min(1),
  techStack: stringArraySchema,
  features: stringArraySchema,
  challenges: stringArraySchema,
  takeaways: stringArraySchema,
  futureIdeas: stringArraySchema,
  gallery: z.array(z.unknown()),
  links: z.object({
    live: optionalUrlSchema,
    github: optionalUrlSchema,
  }),
  relatedIds: relatedIdsSchema,
  team: z.string().min(1),
});

const timelineEventSchema = z.object({
  id: z.string().min(1),
  date: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  importance: z.string().min(1),
  tags: stringArraySchema,
  relatedIds: relatedIdsSchema,
  reflection: z.string().optional(),
  link: z.string().optional(),
});

const ideaSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  status: z.string().min(1),
  description: z.string().min(1),
  relatedIds: relatedIdsSchema,
});

const experimentSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  techStack: stringArraySchema,
  relatedIds: relatedIdsSchema.optional(),
});

const skillSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  level: z.string().min(1),
  relatedIds: relatedIdsSchema,
});

const achievementSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  date: z.string(),
  description: z.string(),
  relatedIds: relatedIdsSchema.optional(),
});

const learningTopicSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  status: z.string().min(1),
  why: z.string().min(1),
  takeaways: z.string(),
  relatedIds: relatedIdsSchema.optional(),
});

const bookSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  author: z.string().min(1),
  status: z.string().min(1),
  rating: z.string(),
  review: z.string().min(1),
});

const blogSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  date: z.string().min(1),
  summary: z.string().min(1),
  tags: stringArraySchema,
  link: z.string().optional(),
});

const communitySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: z.string(),
  description: z.string(),
  link: z.string(),
  relatedIds: relatedIdsSchema.optional(),
});

const quoteSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  author: z.string().min(1),
  context: z.string().min(1),
});

const favoriteSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: z.string().min(1),
  url: z.string(),
  why: z.string().min(1),
});

const faqSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  answer: z.string().min(1),
  category: z.string().min(1),
  featured: z.boolean(),
  tags: stringArraySchema,
});

const socialSchema = z.object({
  id: z.string().min(1),
  platform: z.string().min(1),
  url: z.string().min(1),
  handle: z.string().min(1),
  icon: z.string().min(1),
});

const categoryWith = (itemKey, itemSchema) =>
  z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    [itemKey]: z.array(itemSchema),
  });

export const dataSchemas = {
  "profile.json": profileSchema,
  "projects.json": z.object({
    sectionMeta: sectionMetaSchema,
    projects: z.array(projectSchema),
  }),
  "timeline.json": z.object({
    sectionMeta: sectionMetaSchema,
    events: z.array(timelineEventSchema),
  }),
  "ideas.json": z.object({
    sectionMeta: sectionMetaSchema,
    ideas: z.array(ideaSchema),
  }),
  "experiments.json": z.object({
    sectionMeta: sectionMetaSchema,
    experiments: z.array(experimentSchema),
  }),
  "skills.json": z.object({
    sectionMeta: sectionMetaSchema,
    categories: z.array(categoryWith("skills", skillSchema)),
  }),
  "achievements.json": z.object({
    sectionMeta: sectionMetaSchema,
    categories: z.array(categoryWith("achievements", achievementSchema)),
  }),
  "learning.json": z.object({
    sectionMeta: sectionMetaSchema,
    categories: z.array(categoryWith("topics", learningTopicSchema)),
  }),
  "books.json": z.object({
    sectionMeta: sectionMetaSchema,
    books: z.array(bookSchema),
  }),
  "blogs.json": z.object({
    sectionMeta: sectionMetaSchema,
    blogs: z.array(blogSchema),
  }),
  "communities.json": z.object({
    sectionMeta: sectionMetaSchema,
    communities: z.array(communitySchema),
  }),
  "quotes.json": z.object({
    sectionMeta: sectionMetaSchema,
    quotes: z.array(quoteSchema),
  }),
  "favorites.json": z.object({
    sectionMeta: sectionMetaSchema,
    favorites: z.array(favoriteSchema),
  }),
  "faqs.json": z.object({
    sectionMeta: sectionMetaSchema,
    faqs: z.array(faqSchema),
  }),
  "socials.json": z.object({
    sectionMeta: sectionMetaSchema,
    socials: z.array(socialSchema),
  }),
};
