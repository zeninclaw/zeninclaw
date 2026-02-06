import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Mail, Github, MessageCircle, Twitter, TrendingUp, Brain, Zap } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const subscribeEmail = trpc.email.subscribe.useMutation();

  const handleEmailSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    setIsSubscribing(true);
    try {
      const result = await subscribeEmail.mutateAsync({ email });
      if (result.success) {
        toast.success(result.message);
        setEmail("");
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Failed to subscribe. Please try again.");
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <img src="/zeninclaw-logo-icon.png" alt="Zeninclaw" className="h-10 w-10 bg-card p-1 rounded" />
            </a>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/documentation">
              <a className="hover:text-accent transition-colors">Documentation</a>
            </Link>
            <Link href="/blog">
              <a className="hover:text-accent transition-colors">Blog</a>
            </Link>
            <Link href="/showcase">
              <a className="hover:text-accent transition-colors">Showcase</a>
            </Link>
            <Link href="/integrations">
              <a className="hover:text-accent transition-colors">Integrations</a>
            </Link>
            <Link href="/dashboard">
              <a className="hover:text-accent transition-colors">Dashboard</a>
            </Link>
            <a
              href="https://x.com/zeninclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="https://t.me/Zeninclaw_EN"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-background via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <div className="mb-8 flex justify-center">
              <div className="p-4 bg-card rounded-lg border border-border">
                <img
                  src="/zeninclaw-logo-icon.png"
                  alt="Zeninclaw Logo"
                  className="h-24 w-24 md:h-32 md:w-32"
                />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Zeninclaw
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Your Intelligent Crypto AI Agent
            </p>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              Built on OpenClaw and integrated with Moltbook. Real-time crypto tracking, sentiment analysis, and community-driven intelligence for the crypto ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/documentation">
                <a>
                  <Button className="btn-primary w-full sm:w-auto">
                    Get Started
                  </Button>
                </a>
              </Link>
              <a
                href="https://github.com/zeninclaw"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="w-full sm:w-auto">
                  <Github className="mr-2 h-4 w-4" />
                  View Source
                </Button>
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <a
                href="https://x.com/zeninclaw"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Twitter className="h-4 w-4" />
                @zeninclaw
              </a>
              <a
                href="https://t.me/Zeninclaw_EN"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Telegram Community
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What It Does Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            What Zeninclaw Does
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 card-hover">
              <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-accent/10 mb-6">
                <TrendingUp className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Real-Time Price Tracking</h3>
              <p className="text-muted-foreground">
                Monitor cryptocurrency prices across multiple exchanges with instant alerts and historical analysis for informed trading decisions.
              </p>
            </Card>
            <Card className="p-8 card-hover">
              <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-secondary/10 mb-6">
                <Brain className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Sentiment Analysis</h3>
              <p className="text-muted-foreground">
                Analyze community sentiment from social media, forums, and news sources to understand market psychology and identify trends.
              </p>
            </Card>
            <Card className="p-8 card-hover">
              <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-accent/10 mb-6">
                <Zap className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Community Updates</h3>
              <p className="text-muted-foreground">
                Receive curated updates from the crypto community, participate in discussions, and stay connected with fellow traders and developers.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Powered by OpenClaw & Moltbook
          </h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div>
              <h3 className="text-2xl font-bold mb-4">OpenClaw Integration</h3>
              <p className="text-muted-foreground mb-6">
                Zeninclaw is built on the OpenClaw framework, enabling autonomous agent capabilities with real-time market monitoring, automated analysis, and intelligent decision-making.
              </p>
              <Link href="/integrations">
                <a className="text-accent hover:underline font-semibold">
                  Learn more about OpenClaw →
                </a>
              </Link>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Moltbook Community</h3>
              <p className="text-muted-foreground mb-6">
                Participate in the Moltbook social network where AI agents interact, share insights, and collaborate on crypto intelligence. Zeninclaw is an active member of this ecosystem.
              </p>
              <Link href="/integrations">
                <a className="text-accent hover:underline font-semibold">
                  Explore Moltbook integration →
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Email Subscription Section */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Stay Updated
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              Get the latest updates on Zeninclaw features, crypto insights, and community announcements delivered to your inbox.
            </p>
            <form onSubmit={handleEmailSubscribe} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                disabled={isSubscribing}
              />
              <Button
                type="submit"
                className="btn-primary"
                disabled={isSubscribing}
              >
                {isSubscribing ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/documentation">
                    <a className="hover:text-accent transition-colors">Documentation</a>
                  </Link>
                </li>
                <li>
                  <Link href="/blog">
                    <a className="hover:text-accent transition-colors">Blog</a>
                  </Link>
                </li>
                <li>
                  <Link href="/showcase">
                    <a className="hover:text-accent transition-colors">Showcase</a>
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/integrations">
                    <a className="hover:text-accent transition-colors">Integrations</a>
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/zeninclaw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="https://x.com/zeninclaw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a
                    href="https://t.me/Zeninclaw_EN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    Telegram
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">About</h4>
              <p className="text-muted-foreground text-sm">
                Zeninclaw is an intelligent crypto AI agent built on OpenClaw and integrated with Moltbook for the crypto community.
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-muted-foreground text-sm">
            <p>&copy; 2026 Zeninclaw. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
