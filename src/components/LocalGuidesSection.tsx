import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";

interface LocalGuidesSectionProps {
  cityName: string;
  slugs: string[];
}

export const resolveLocalGuides = (slugs: string[]) =>
  slugs
    .map((slug) => blogPosts.find((post) => post.slug === slug && post.content && !post.hidden))
    .filter((post): post is (typeof blogPosts)[number] => Boolean(post));

const LocalGuidesSection = ({ cityName, slugs }: LocalGuidesSectionProps) => {
  const guides = resolveLocalGuides(slugs);
  if (guides.length === 0) return null;

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="h-6 w-6 text-accent" />
            <h2 className="text-2xl md:text-3xl font-bold">
              Painting Guides for <span className="text-accent">{cityName}</span> Homeowners
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {guides.map((post) => (
              <li key={post.slug}>
                <Link
                  to={`/${post.slug}`}
                  className="group flex h-full items-center justify-between gap-4 rounded-lg border border-border bg-card px-5 py-4 font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <span>{post.title}</span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default LocalGuidesSection;
