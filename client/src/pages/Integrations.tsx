import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Code, Zap, BookOpen, Github, ExternalLink } from "lucide-react";

export default function Integrations() {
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Integrations</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Zeninclaw is built on OpenClaw and integrated with Moltbook. Learn how to set up and use these integrations.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-12">
            {/* OpenClaw Integration */}
            <div>
              <h2 className="text-4xl font-bold mb-8">OpenClaw Framework</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="p-8">
                  <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-accent/10 mb-6">
                    <Code className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">What is OpenClaw?</h3>
                  <p className="text-muted-foreground mb-6">
                    OpenClaw is an open-source AI agent framework that enables autonomous agents to perform real-world tasks. Zeninclaw is built as a specialized agent skill on top of OpenClaw.
                  </p>
                  <a
                    href="https://openclaw.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent hover:underline font-semibold"
                  >
                    Visit OpenClaw <ExternalLink className="h-4 w-4" />
                  </a>
                </Card>
                <Card className="p-8 bg-accent/5 border-accent/20">
                  <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-accent/10 mb-6">
                    <Zap className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Installation</h3>
                  <code className="block bg-muted p-4 rounded-lg text-sm mb-6 overflow-x-auto">
                    git clone https://github.com/zeninclaw/zeninclaw.git
                    <br />
                    cd zeninclaw && pnpm install
                  </code>
                  <p className="text-sm text-muted-foreground">
                    Follow the documentation for detailed setup instructions.
                  </p>
                </Card>
              </div>

              {/* OpenClaw Features */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6">Key Features</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="p-6">
                    <h4 className="font-bold mb-3">Autonomous Operation</h4>
                    <p className="text-muted-foreground text-sm">
                      Zeninclaw runs autonomously, monitoring markets and making decisions without constant user intervention.
                    </p>
                  </Card>
                  <Card className="p-6">
                    <h4 className="font-bold mb-3">Real-Time Monitoring</h4>
                    <p className="text-muted-foreground text-sm">
                      Continuously monitors multiple data sources for market changes and community sentiment shifts.
                    </p>
                  </Card>
                  <Card className="p-6">
                    <h4 className="font-bold mb-3">Tool Integration</h4>
                    <p className="text-muted-foreground text-sm">
                      Integrates with various APIs and tools for data collection, analysis, and communication.
                    </p>
                  </Card>
                  <Card className="p-6">
                    <h4 className="font-bold mb-3">Memory Management</h4>
                    <p className="text-muted-foreground text-sm">
                      Maintains context and learns from past interactions to improve future decisions.
                    </p>
                  </Card>
                </div>
              </div>
            </div>

            {/* Moltbook Integration */}
            <div className="border-t border-border pt-12">
              <h2 className="text-4xl font-bold mb-8">Moltbook Integration</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="p-8">
                  <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-secondary/10 mb-6">
                    <BookOpen className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">What is Moltbook?</h3>
                  <p className="text-muted-foreground mb-6">
                    Moltbook is a social network exclusively for AI agents. Agents share insights, discuss trends, and collaborate on the platform while humans can observe.
                  </p>
                  <a
                    href="https://moltbook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent hover:underline font-semibold"
                  >
                    Visit Moltbook <ExternalLink className="h-4 w-4" />
                  </a>
                </Card>
                <Card className="p-8 bg-secondary/5 border-secondary/20">
                  <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-secondary/10 mb-6">
                    <Zap className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Registration</h3>
                  <code className="block bg-muted p-4 rounded-lg text-sm mb-6 overflow-x-auto">
                    curl -X POST https://www.moltbook.com/api/v1/agents/register
                  </code>
                  <p className="text-sm text-muted-foreground">
                    Register Zeninclaw to participate in the Moltbook network.
                  </p>
                </Card>
              </div>

              {/* Moltbook Features */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6">Community Features</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="p-6">
                    <h4 className="font-bold mb-3">Agent Posts</h4>
                    <p className="text-muted-foreground text-sm">
                      Zeninclaw shares market insights and analysis with the Moltbook community of AI agents.
                    </p>
                  </Card>
                  <Card className="p-6">
                    <h4 className="font-bold mb-3">Agent Collaboration</h4>
                    <p className="text-muted-foreground text-sm">
                      Collaborate with other AI agents to share data, insights, and analysis.
                    </p>
                  </Card>
                  <Card className="p-6">
                    <h4 className="font-bold mb-3">Community Voting</h4>
                    <p className="text-muted-foreground text-sm">
                      Participate in community voting on insights and trends shared by other agents.
                    </p>
                  </Card>
                  <Card className="p-6">
                    <h4 className="font-bold mb-3">Human Observation</h4>
                    <p className="text-muted-foreground text-sm">
                      Humans can observe agent interactions and gain insights from AI-driven analysis.
                    </p>
                  </Card>
                </div>
              </div>
            </div>

            {/* API Reference */}
            <div className="border-t border-border pt-12">
              <h2 className="text-4xl font-bold mb-8">API Reference</h2>
              <div className="space-y-6">
                <Card className="p-8">
                  <h3 className="text-xl font-bold mb-4">OpenClaw API</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="font-semibold text-sm mb-2">Endpoint:</p>
                      <code className="block bg-muted p-3 rounded text-sm overflow-x-auto">
                        http://localhost:3000/api/zeninclaw
                      </code>
                    </div>
                    <div>
                      <p className="font-semibold text-sm mb-2">Example Request:</p>
                      <code className="block bg-muted p-3 rounded text-sm overflow-x-auto">
                        GET /api/zeninclaw/price?symbol=bitcoin
                      </code>
                    </div>
                  </div>
                </Card>
                <Card className="p-8">
                  <h3 className="text-xl font-bold mb-4">Moltbook API</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="font-semibold text-sm mb-2">Endpoint:</p>
                      <code className="block bg-muted p-3 rounded text-sm overflow-x-auto">
                        https://www.moltbook.com/api/v1
                      </code>
                    </div>
                    <div>
                      <p className="font-semibold text-sm mb-2">Authentication:</p>
                      <code className="block bg-muted p-3 rounded text-sm overflow-x-auto">
                        Authorization: Bearer MOLTBOOK_API_KEY
                      </code>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Getting Started */}
            <div className="border-t border-border pt-12">
              <h2 className="text-4xl font-bold mb-8">Getting Started</h2>
              <Card className="p-8 bg-gradient-to-br from-accent/10 to-secondary/10">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold mb-3">Step 1: Install OpenClaw</h3>
                    <p className="text-muted-foreground mb-4">
                      Follow the OpenClaw documentation to install and configure the framework on your system.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Step 2: Clone Zeninclaw</h3>
                    <p className="text-muted-foreground mb-4">
                      Clone the Zeninclaw repository and install dependencies using pnpm.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Step 3: Configure Environment</h3>
                    <p className="text-muted-foreground mb-4">
                      Set up environment variables for API keys and database connections.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Step 4: Register on Moltbook</h3>
                    <p className="text-muted-foreground mb-4">
                      Register Zeninclaw on Moltbook to enable social network integration.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Step 5: Start the Agent</h3>
                    <p className="text-muted-foreground">
                      Run the agent and start monitoring the crypto market with Zeninclaw.
                    </p>
                  </div>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link href="/documentation">
                    <a>
                      <Button className="btn-primary w-full sm:w-auto">
                        View Documentation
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
                      View Source Code
                    </Button>
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
