import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, Calendar, User, Loader2 } from "lucide-react";
import { Streamdown } from "streamdown";

function BlogList() {
  const { data: posts, isLoading } = trpc.blog.list.useQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  const categories = ["News", "Update", "Guide", "Analysis"];

  return (
    <div>
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-background via-background to-accent/5">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Blog</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Latest news, updates, and insights from the Zeninclaw team and crypto community.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {!posts || posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No blog posts yet. Check back soon for updates!
              </p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-8">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <a>
                    <Card className="p-8 card-hover cursor-pointer">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                          {post.category}
                        </span>
                        <span className="text-sm text-muted-foreground flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h2 className="text-3xl font-bold mb-4 hover:text-accent transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-muted-foreground mb-4 line-clamp-2">
                        {post.excerpt || post.content.substring(0, 150)}...
                      </p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        {post.author}
                      </div>
                    </Card>
                  </a>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function BlogDetail({ slug }: { slug: string }) {
  const { data: post, isLoading } = trpc.blog.getBySlug.useQuery({ slug });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Post not found</h2>
        <Link href="/blog">
          <a className="text-accent hover:underline">Back to blog</a>
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-background via-background to-accent/5">
        <div className="container mx-auto px-4">
          <Link href="/blog">
            <a className="inline-flex items-center gap-2 text-accent hover:underline mb-8">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </a>
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold">
              {post.category}
            </span>
            <span className="text-sm text-muted-foreground flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{post.title}</h1>
          <div className="flex items-center gap-2 text-muted-foreground">
            <User className="h-5 w-5" />
            <span>{post.author}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-96 object-cover rounded-lg mb-12"
              />
            )}
            <div className="prose prose-invert max-w-none">
              <Streamdown>{post.content}</Streamdown>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Blog() {
  const [match, params] = useRoute("/blog/:slug");

  if (match) {
    return <BlogDetail slug={params!.slug} />;
  }

  return <BlogList />;
}
