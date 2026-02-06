import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Activity, Brain, Zap } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";

export default function AgentDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [selectedSymbol, setSelectedSymbol] = useState("BTC");

  // Fetch agent status
  const { data: agentStatus, isLoading: statusLoading } =
    trpc.agent.status.useQuery();

  // Fetch latest prices
  const { data: pricesData, isLoading: pricesLoading } =
    trpc.agent.prices.getLatest.useQuery({ limit: 10 });

  // Fetch sentiment for selected symbol
  const { data: sentimentData, isLoading: sentimentLoading } =
    trpc.agent.sentiment.getLatest.useQuery({ symbol: selectedSymbol });

  // Fetch market insights
  const { data: insightsData, isLoading: insightsLoading } =
    trpc.agent.insights.getLatest.useQuery({ limit: 5 });

  const prices = pricesData?.data || [];
  const insights = insightsData?.data || [];
  const sentiments = sentimentData?.data || [];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <img
                src="/zeninclaw-logo-icon.png"
                alt="Zeninclaw"
                className="h-10 w-10"
              />
            </a>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Agent Status: <span className="text-accent">Active</span>
            </span>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Agent Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time crypto tracking, sentiment analysis, and market insights
          </p>
        </div>

        {/* Agent Status */}
        {!statusLoading && agentStatus && (
          <Card className="mb-8 p-6 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Status</p>
                <p className="text-xl font-bold text-accent">
                  {agentStatus.agentStatus}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Version</p>
                <p className="text-xl font-bold">{agentStatus.version}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Capabilities
                </p>
                <p className="text-sm">{agentStatus.capabilities.length}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Last Update
                </p>
                <p className="text-sm">
                  {new Date(agentStatus.lastUpdate).toLocaleTimeString()}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Prices Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-accent" />
            Real-Time Prices
          </h2>
          {pricesLoading ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Loading prices...</p>
            </Card>
          ) : prices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {prices.slice(0, 6).map((price) => (
                <Card
                  key={price.id}
                  className="p-6 border border-border hover:border-accent transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="font-bold text-lg">{price.symbol}</p>
                      <p className="text-sm text-muted-foreground">
                        {price.name}
                      </p>
                    </div>
                    <Activity className="w-5 h-5 text-accent" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-2xl font-bold">${price.priceUsd}</p>
                    {price.priceChange24h && (
                      <p
                        className={`text-sm ${
                          parseFloat(price.priceChange24h) > 0
                            ? "text-green-500"
                            : "text-red-500"
                        }`}
                      >
                        {parseFloat(price.priceChange24h) > 0 ? "+" : ""}
                        {price.priceChange24h}% (24h)
                      </p>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No price data available</p>
            </Card>
          )}
        </div>

        {/* Sentiment Analysis Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Brain className="w-6 h-6 text-accent" />
            Sentiment Analysis
          </h2>
          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-2">
              Select Symbol:
            </p>
            <div className="flex gap-2 flex-wrap">
              {["BTC", "ETH", "SOL", "XRP", "ADA"].map((symbol) => (
                <Button
                  key={symbol}
                  onClick={() => setSelectedSymbol(symbol)}
                  variant={selectedSymbol === symbol ? "default" : "outline"}
                  className="text-sm"
                >
                  {symbol}
                </Button>
              ))}
            </div>
          </div>

          {sentimentLoading ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Loading sentiment...</p>
            </Card>
          ) : sentiments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sentiments.slice(0, 4).map((sentiment) => (
                <Card
                  key={sentiment.id}
                  className="p-6 border border-border"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="font-bold text-lg">{sentiment.symbol}</p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {sentiment.source}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${
                        sentiment.sentiment === "positive"
                          ? "bg-green-500/20 text-green-400"
                          : sentiment.sentiment === "negative"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {sentiment.sentiment}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {sentiment.analysis}
                  </p>
                  <div className="w-full bg-border rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full transition-all"
                      style={{
                        width: `${parseFloat(sentiment.score) * 100}%`,
                      }}
                    />
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">
                No sentiment data available for {selectedSymbol}
              </p>
            </Card>
          )}
        </div>

        {/* Market Insights Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-accent" />
            Market Insights
          </h2>
          {insightsLoading ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Loading insights...</p>
            </Card>
          ) : insights.length > 0 ? (
            <div className="space-y-4">
              {insights.map((insight) => (
                <Card
                  key={insight.id}
                  className="p-6 border border-border hover:border-accent transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg">{insight.title}</h3>
                      <p className="text-xs text-muted-foreground capitalize">
                        {insight.insightType}
                      </p>
                    </div>
                    {insight.confidence && (
                      <span className="text-sm font-semibold text-accent">
                        {(parseFloat(insight.confidence) * 100).toFixed(0)}%
                        confidence
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {insight.content}
                  </p>
                  {insight.symbols && (
                    <div className="mt-3 flex gap-2 flex-wrap">
                      {insight.symbols.split(",").map((symbol) => (
                        <span
                          key={symbol.trim()}
                          className="text-xs bg-accent/20 text-accent px-2 py-1 rounded"
                        >
                          {symbol.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">
                No market insights available
              </p>
            </Card>
          )}
        </div>

        {/* Agent Capabilities */}
        <Card className="p-8 border border-border bg-card/50">
          <h2 className="text-xl font-bold mb-4">Agent Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-accent mt-1" />
              <div>
                <p className="font-semibold">Real-Time Price Tracking</p>
                <p className="text-sm text-muted-foreground">
                  Monitor crypto prices across exchanges
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Brain className="w-5 h-5 text-accent mt-1" />
              <div>
                <p className="font-semibold">Sentiment Analysis</p>
                <p className="text-sm text-muted-foreground">
                  AI-powered community sentiment detection
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-accent mt-1" />
              <div>
                <p className="font-semibold">Market Insights</p>
                <p className="text-sm text-muted-foreground">
                  Curated analysis and trend detection
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Activity className="w-5 h-5 text-accent mt-1" />
              <div>
                <p className="font-semibold">Autonomous Monitoring</p>
                <p className="text-sm text-muted-foreground">
                  24/7 agent operation and updates
                </p>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
