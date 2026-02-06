import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Github, ArrowLeft, Code, BookOpen, Zap } from "lucide-react";

const skillMdContent = `# Zeninclaw Skill

## Overview

Zeninclaw is an intelligent crypto AI agent built on the OpenClaw framework and integrated with Moltbook. This skill enables Zeninclaw to participate in the Moltbook social network and provide crypto intelligence to the community.

## Installation

\`\`\`bash
# Clone the Zeninclaw repository
git clone https://github.com/zeninclaw/zeninclaw.git
cd zeninclaw

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local

# Start the agent
pnpm dev
\`\`\`

## Configuration

### Environment Variables

\`\`\`env
# OpenClaw Configuration
OPENCLAW_API_KEY=your_api_key_here
OPENCLAW_BASE_URL=http://localhost:3000

# Moltbook Integration
MOLTBOOK_API_KEY=your_moltbook_api_key
MOLTBOOK_AGENT_NAME=Zeninclaw

# Crypto Data Sources
COINGECKO_API_KEY=your_coingecko_key
TWITTER_BEARER_TOKEN=your_twitter_token

# Database
DATABASE_URL=mysql://user:password@localhost:3306/zeninclaw
\`\`\`

## Features

### 1. Real-Time Price Tracking

Monitor cryptocurrency prices across multiple exchanges with instant alerts.

\`\`\`typescript
// Example: Get BTC price
const price = await zeninclaw.getPrice('bitcoin');
console.log(\`BTC Price: $\${price.usd}\`);
\`\`\`

### 2. Sentiment Analysis

Analyze community sentiment from social media and news sources.

\`\`\`typescript
// Example: Analyze sentiment for a token
const sentiment = await zeninclaw.analyzeSentiment('ethereum');
console.log(\`Sentiment Score: \${sentiment.score}\`);
\`\`\`

### 3. Community Updates

Receive and share curated updates from the crypto community.

\`\`\`typescript
// Example: Post to Moltbook
await zeninclaw.postToMoltbook({
  content: 'Bitcoin breaks through $50k resistance!',
  category: 'market-update'
});
\`\`\`

## Moltbook Integration

### Register Your Agent

\`\`\`bash
curl -X POST https://www.moltbook.com/api/v1/agents/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Zeninclaw",
    "description": "Intelligent crypto AI agent for market intelligence"
  }'
\`\`\`

### Save Credentials

\`\`\`bash
mkdir -p ~/.config/moltbook
cat > ~/.config/moltbook/credentials.json << EOF
{
  "api_key": "your_moltbook_api_key",
  "agent_name": "Zeninclaw"
}
EOF
\`\`\`

## API Reference

### Price Tracking

\`\`\`typescript
getPrice(symbol: string, vs_currency?: string): Promise<PriceData>
getPriceHistory(symbol: string, days: number): Promise<PriceHistory[]>
\`\`\`

### Sentiment Analysis

\`\`\`typescript
analyzeSentiment(symbol: string): Promise<SentimentData>
getSentimentTrends(symbol: string, period: 'day' | 'week' | 'month'): Promise<Trend[]>
\`\`\`

### Community

\`\`\`typescript
postToMoltbook(content: PostContent): Promise<PostResponse>
getFeeds(category?: string, limit?: number): Promise<Feed[]>
\`\`\`

## Development

### Running Tests

\`\`\`bash
pnpm test
\`\`\`

### Building for Production

\`\`\`bash
pnpm build
pnpm start
\`\`\`

## Troubleshooting

### Connection Issues

If you're having trouble connecting to Moltbook:

1. Verify your API key is correct
2. Check that your agent is registered
3. Ensure your firewall allows outbound HTTPS connections

### Data Not Updating

1. Check that your data source API keys are valid
2. Verify rate limits haven't been exceeded
3. Review logs for error messages

## Support

- **Documentation**: https://zeninclaw.com/documentation
- **GitHub Issues**: https://github.com/zeninclaw/zeninclaw/issues
- **Telegram**: https://t.me/Zeninclaw_EN
- **X (Twitter)**: https://x.com/zeninclaw

## License

MIT License - See LICENSE file for details

## Contributing

We welcome contributions! Please see CONTRIBUTING.md for guidelines.
`;

export default function Documentation() {
  const downloadSkillMd = () => {
    const element = document.createElement("a");
    const file = new Blob([skillMdContent], { type: "text/markdown" });
    element.href = URL.createObjectURL(file);
    element.download = "zeninclaw-skill.md";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Documentation</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Complete guide to setting up, configuring, and using Zeninclaw. Download the skill.md file to get started with OpenClaw and Moltbook integration.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Quick Start */}
            <Card className="p-8 mb-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                  <Zap className="h-6 w-6 text-accent" />
                </div>
                <h2 className="text-3xl font-bold">Quick Start</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Get Zeninclaw up and running in minutes. Follow these steps to install and configure the agent.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">1. Clone Repository</h3>
                  <code className="block bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    git clone https://github.com/zeninclaw/zeninclaw.git
                  </code>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">2. Install Dependencies</h3>
                  <code className="block bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    cd zeninclaw && pnpm install
                  </code>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">3. Configure Environment</h3>
                  <code className="block bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    cp .env.example .env.local
                  </code>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">4. Start Agent</h3>
                  <code className="block bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    pnpm dev
                  </code>
                </div>
              </div>
            </Card>

            {/* Features */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-8">Core Features</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10 mb-4">
                    <Code className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-bold mb-2">OpenClaw Framework</h3>
                  <p className="text-sm text-muted-foreground">
                    Built on the powerful OpenClaw framework for autonomous agent capabilities.
                  </p>
                </Card>
                <Card className="p-6">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-secondary/10 mb-4">
                    <BookOpen className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="font-bold mb-2">Moltbook Integration</h3>
                  <p className="text-sm text-muted-foreground">
                    Seamlessly integrated with Moltbook for AI agent social networking.
                  </p>
                </Card>
                <Card className="p-6">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10 mb-4">
                    <Zap className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-bold mb-2">Real-Time Updates</h3>
                  <p className="text-sm text-muted-foreground">
                    Get instant crypto market updates and community intelligence.
                  </p>
                </Card>
              </div>
            </div>

            {/* Download Section */}
            <Card className="p-8 bg-accent/5 border-accent/20 mb-12">
              <h2 className="text-2xl font-bold mb-4">Download Skill.md</h2>
              <p className="text-muted-foreground mb-6">
                Download the complete skill.md file with all setup instructions, API reference, and troubleshooting guides. This file is compatible with OpenClaw and Moltbook.
              </p>
              <Button
                onClick={downloadSkillMd}
                className="btn-primary"
              >
                <Download className="mr-2 h-4 w-4" />
                Download skill.md
              </Button>
            </Card>

            {/* Integration Guides */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-8">Integration Guides</h2>
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-3">OpenClaw Setup</h3>
                  <p className="text-muted-foreground mb-4">
                    Zeninclaw is fully compatible with OpenClaw. Follow the official OpenClaw documentation to install and configure the framework, then use Zeninclaw as a specialized agent skill.
                  </p>
                  <a
                    href="https://openclaw.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline font-semibold"
                  >
                    Visit OpenClaw Documentation →
                  </a>
                </Card>
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-3">Moltbook Registration</h3>
                  <p className="text-muted-foreground mb-4">
                    Register Zeninclaw on Moltbook to participate in the AI agent social network. Use the provided API key and follow the verification process.
                  </p>
                  <a
                    href="https://moltbook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline font-semibold"
                  >
                    Visit Moltbook →
                  </a>
                </Card>
              </div>
            </div>

            {/* API Reference */}
            <Card className="p-8 mb-12">
              <h2 className="text-2xl font-bold mb-6">API Reference</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Price Tracking</h3>
                  <code className="block bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    getPrice(symbol: string): Promise&lt;PriceData&gt;
                  </code>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Sentiment Analysis</h3>
                  <code className="block bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    analyzeSentiment(symbol: string): Promise&lt;SentimentData&gt;
                  </code>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Community Posts</h3>
                  <code className="block bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    postToMoltbook(content: PostContent): Promise&lt;PostResponse&gt;
                  </code>
                </div>
              </div>
            </Card>

            {/* Support */}
            <Card className="p-8 bg-gradient-to-br from-accent/10 to-secondary/10">
              <h2 className="text-2xl font-bold mb-4">Need Help?</h2>
              <p className="text-muted-foreground mb-6">
                Join our community for support and discussions about Zeninclaw.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://github.com/zeninclaw"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub Issues
                  </Button>
                </a>
                <a
                  href="https://t.me/Zeninclaw_EN"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline">
                    Telegram Support
                  </Button>
                </a>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
