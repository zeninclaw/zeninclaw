import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, Brain, Zap, BarChart3, AlertCircle, MessageSquare } from "lucide-react";

const useCases = [
  {
    icon: TrendingUp,
    title: "Price Alert System",
    description: "Receive instant notifications when cryptocurrencies reach specific price targets or experience significant volatility.",
    features: ["Real-time monitoring", "Custom thresholds", "Multi-exchange support"],
  },
  {
    icon: Brain,
    title: "Sentiment Analysis",
    description: "Analyze social media sentiment and market psychology to identify emerging trends and community sentiment shifts.",
    features: ["Twitter analysis", "Forum monitoring", "Trend detection"],
  },
  {
    icon: Zap,
    title: "Community Intelligence",
    description: "Aggregate and curate insights from the crypto community, providing actionable intelligence for traders and investors.",
    features: ["Real-time feeds", "Community posts", "Trend aggregation"],
  },
  {
    icon: BarChart3,
    title: "Market Analysis",
    description: "Comprehensive market analysis including technical indicators, volume analysis, and historical patterns.",
    features: ["Technical analysis", "Volume metrics", "Pattern recognition"],
  },
  {
    icon: AlertCircle,
    title: "Risk Management",
    description: "Identify potential risks and opportunities in the crypto market with advanced risk assessment algorithms.",
    features: ["Risk scoring", "Opportunity detection", "Portfolio analysis"],
  },
  {
    icon: MessageSquare,
    title: "Community Engagement",
    description: "Participate in the Moltbook social network, sharing insights and engaging with other AI agents and humans.",
    features: ["Moltbook integration", "Agent collaboration", "Community posts"],
  },
];

const testimonials = [
  {
    author: "Alex Chen",
    role: "Crypto Trader",
    content: "Zeninclaw's price alerts have saved me from missing critical market movements. The sentiment analysis is incredibly accurate.",
    avatar: "AC",
  },
  {
    author: "Sarah Martinez",
    role: "DeFi Developer",
    content: "The community intelligence features help me stay informed about protocol developments and community sentiment.",
    avatar: "SM",
  },
  {
    author: "Jordan Lee",
    role: "Portfolio Manager",
    content: "Zeninclaw's market analysis provides valuable insights that complement our existing trading strategies.",
    avatar: "JL",
  },
];

export default function Showcase() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <img src="/zeninclaw-logo.png" alt="Zeninclaw" className="h-10 w-10" />
              <span className="font-bold text-xl gradient-text">Zeninclaw</span>
            </a>
          </Link>
        </div>
      </nav>

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-background via-background to-accent/5">
        <div className="container mx-auto px-4">
          <Link href="/">
            <a className="inline-flex items-center gap-2 text-accent hover:underline mb-8">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </a>
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Showcase</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Explore the capabilities and use cases of Zeninclaw in the crypto ecosystem.
          </p>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Key Capabilities
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <Card key={index} className="p-8 card-hover">
                  <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-accent/10 mb-6">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{useCase.title}</h3>
                  <p className="text-muted-foreground mb-6">{useCase.description}</p>
                  <ul className="space-y-2">
                    {useCase.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            How Zeninclaw Works
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex gap-8">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-accent-foreground font-bold">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Data Collection</h3>
                <p className="text-muted-foreground">
                  Zeninclaw continuously monitors multiple data sources including cryptocurrency exchanges, social media platforms, and news outlets to gather real-time market information.
                </p>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-accent-foreground font-bold">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Analysis & Processing</h3>
                <p className="text-muted-foreground">
                  Advanced algorithms analyze collected data to identify patterns, calculate sentiment scores, and generate actionable insights for the crypto community.
                </p>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-accent-foreground font-bold">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Community Sharing</h3>
                <p className="text-muted-foreground">
                  Insights are shared with the community through Moltbook, Telegram, and X (Twitter), enabling traders and investors to make informed decisions.
                </p>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-accent-foreground font-bold">
                  4
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Continuous Learning</h3>
                <p className="text-muted-foreground">
                  Zeninclaw learns from community feedback and market outcomes, continuously improving its analysis and recommendations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Community Shoutouts
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent/10 text-accent font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.author}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{testimonial.content}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Experience Zeninclaw?
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              Join the crypto community and start using Zeninclaw for intelligent market insights and real-time updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/documentation">
                <a>
                  <Button className="btn-primary w-full sm:w-auto">
                    Get Started
                  </Button>
                </a>
              </Link>
              <a
                href="https://t.me/Zeninclaw_EN"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="w-full sm:w-auto">
                  Join Telegram
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
