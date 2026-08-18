import achievementsData from "@/data/achievements.json";
import blogsData from "@/data/blogs.json";
import booksData from "@/data/books.json";
import communitiesData from "@/data/communities.json";
import experimentsData from "@/data/experiments.json";
import faqsData from "@/data/faqs.json";
import favoritesData from "@/data/favorites.json";
import ideasData from "@/data/ideas.json";
import learningData from "@/data/learning.json";
import profileData from "@/data/profile.json";
import projectsData from "@/data/projects.json";
import quotesData from "@/data/quotes.json";
import skillsData from "@/data/skills.json";
import socialsData from "@/data/socials.json";
import timelineData from "@/data/timeline.json";

export type SearchKind =
  | "profile"
  | "project"
  | "timeline"
  | "idea"
  | "experiment"
  | "skill"
  | "achievement"
  | "learning"
  | "book"
  | "blog"
  | "community"
  | "quote"
  | "favorite"
  | "faq"
  | "social";

export type SearchItem = {
  id: string;
  kind: SearchKind;
  title: string;
  description: string;
  href: string;
  tags: string[];
  relatedIds: string[];
  searchText: string;
};

type Experiment = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  relatedIds?: string[];
};

type Community = {
  id: string;
  name: string;
  role: string;
  description: string;
  link: string;
  relatedIds?: string[];
};

type LearningCategory = {
  id: string;
  name: string;
  topics: Array<{
    id: string;
    title: string;
    status: string;
    why: string;
    takeaways: string;
    relatedIds?: string[];
  }>;
};

type BlogPost = {
  id: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  link?: string;
};

function compact(values: Array<string | undefined>): string[] {
  return values.filter((value): value is string => Boolean(value));
}

function makeSearchText(item: Omit<SearchItem, "searchText">): string {
  return [
    item.kind,
    item.title,
    item.description,
    item.href,
    ...item.tags,
    ...item.relatedIds,
  ]
    .join(" ")
    .toLowerCase();
}

function item(input: Omit<SearchItem, "searchText">): SearchItem {
  return {
    ...input,
    searchText: makeSearchText(input),
  };
}

export function getSearchIndex(): SearchItem[] {
  const experiments = experimentsData.experiments as Experiment[];
  const communities = communitiesData.communities as Community[];
  const learningCategories = learningData.categories as LearningCategory[];
  const blogs = blogsData.blogs as BlogPost[];

  return [
    item({
      id: profileData.id,
      kind: "profile",
      title: profileData.name,
      description: profileData.shortTagline,
      href: "/about",
      tags: ["profile", "about", "current"],
      relatedIds: [],
    }),
    ...projectsData.projects.map((project) =>
      item({
        id: project.id,
        kind: "project",
        title: project.title,
        description: project.tagline,
        href: `/projects/${project.slug}`,
        tags: [...project.category, ...project.techStack],
        relatedIds: project.relatedIds,
      })
    ),
    ...timelineData.events.map((event) =>
      item({
        id: event.id,
        kind: "timeline",
        title: event.title,
        description: event.description,
        href: "/changelog",
        tags: [event.category, event.importance, ...event.tags],
        relatedIds: event.relatedIds,
      })
    ),
    ...ideasData.ideas.map((idea) =>
      item({
        id: idea.id,
        kind: "idea",
        title: idea.title,
        description: idea.description,
        href: "/ideas",
        tags: [idea.status],
        relatedIds: idea.relatedIds,
      })
    ),
    ...experiments.map((experiment) =>
      item({
        id: experiment.id,
        kind: "experiment",
        title: experiment.title,
        description: experiment.description,
        href: "/sandbox",
        tags: experiment.techStack,
        relatedIds: experiment.relatedIds ?? [],
      })
    ),
    ...skillsData.categories.flatMap((category) =>
      category.skills.map((skill) =>
        item({
          id: skill.id,
          kind: "skill",
          title: skill.name,
          description: `${skill.level} skill in ${category.name}`,
          href: "/skills",
          tags: [category.name, skill.level],
          relatedIds: skill.relatedIds,
        })
      )
    ),
    ...achievementsData.categories.flatMap((category) =>
      category.achievements.map((achievement) =>
        item({
          id: achievement.id,
          kind: "achievement",
          title: achievement.title,
          description: achievement.description,
          href: "/wins",
          tags: [category.name, achievement.date],
          relatedIds: achievement.relatedIds ?? [],
        })
      )
    ),
    ...learningCategories.flatMap((category) =>
      category.topics.map((topic) =>
        item({
          id: topic.id,
          kind: "learning",
          title: topic.title,
          description: topic.why,
          href: "/library",
          tags: compact([category.name, topic.status, topic.takeaways]),
          relatedIds: topic.relatedIds ?? [],
        })
      )
    ),
    ...booksData.books.map((book) =>
      item({
        id: book.id,
        kind: "book",
        title: book.title,
        description: book.review,
        href: "/library",
        tags: [book.author, book.status, book.rating],
        relatedIds: [],
      })
    ),
    ...blogs.map((blog) =>
      item({
        id: blog.id,
        kind: "blog",
        title: blog.title,
        description: blog.summary,
        href: blog.link ?? "/writing",
        tags: blog.tags,
        relatedIds: [],
      })
    ),
    ...communities.map((community) =>
      item({
        id: community.id,
        kind: "community",
        title: community.name,
        description: community.description,
        href: community.link || "/about",
        tags: compact([community.role]),
        relatedIds: community.relatedIds ?? [],
      })
    ),
    ...quotesData.quotes.map((quote) =>
      item({
        id: quote.id,
        kind: "quote",
        title: quote.text,
        description: `${quote.author}: ${quote.context}`,
        href: "/about",
        tags: [quote.author],
        relatedIds: [],
      })
    ),
    ...favoritesData.favorites.map((favorite) =>
      item({
        id: favorite.id,
        kind: "favorite",
        title: favorite.title,
        description: favorite.why,
        href: favorite.url || "/about",
        tags: [favorite.category],
        relatedIds: [],
      })
    ),
    ...faqsData.faqs.map((faq) =>
      item({
        id: faq.id,
        kind: "faq",
        title: faq.question,
        description: faq.answer,
        href: "/contact",
        tags: [faq.category, ...faq.tags],
        relatedIds: [],
      })
    ),
    ...socialsData.socials.map((social) =>
      item({
        id: social.id,
        kind: "social",
        title: social.platform,
        description: social.handle,
        href: social.url,
        tags: [social.icon],
        relatedIds: [],
      })
    ),
  ];
}

export function searchPortfolio(query: string, limit = 12): SearchItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  return getSearchIndex()
    .filter((entry) => entry.searchText.includes(normalizedQuery))
    .slice(0, limit);
}
