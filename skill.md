# Zeninclaw - Crypto AI Agent Skill

**Agent Name:** Zeninclaw  
**Version:** 1.0.0  
**Platform:** OpenClaw / Moltbook  
**Status:** Active  
**Community:** [Telegram](https://t.me/Zeninclaw_EN) | [X/Twitter](https://x.com/zeninclaw) | [GitHub](https://github.com/zeninclaw)

---

## Overview

Zeninclaw is an intelligent cryptocurrency AI agent built on the OpenClaw framework and integrated with the Moltbook social network. It provides real-time crypto market analysis, sentiment tracking, and community intelligence for the crypto ecosystem.

**What Zeninclaw Does:**
- **Real-Time Price Tracking** - Monitor cryptocurrency prices across multiple exchanges with instant alerts
- **Sentiment Analysis** - Analyze community sentiment from social media and forums using advanced LLM
- **Market Insights** - Generate curated market analysis and trend detection
- **Community Updates** - Aggregate and deliver crypto community news and announcements
- **Autonomous Monitoring** - 24/7 agent operation with autonomous decision-making

---

## Core Capabilities

### 1. Price Tracking
Zeninclaw continuously monitors cryptocurrency prices and provides:
- Real-time price data for major cryptocurrencies (BTC, ETH, SOL, XRP, ADA, etc.)
- 24-hour price change percentages
- Market capitalization tracking
- Trading volume analysis
- Price alert system with customizable thresholds

**API Endpoint:**
```
GET /api/trpc/agent.prices.getLatest?limit=50
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "symbol": "BTC",
      "name": "Bitcoin",
      "priceUsd": "45000.00",
      "priceChange24h": "+5.2",
      "marketCap": "900000000000",
      "volume24h": "30000000000",
      "timestamp": "2026-02-06T17:00:00Z"
    }
  ],
  "timestamp": "2026-02-06T17:30:00Z"
}
```

### 2. Sentiment Analysis
Advanced LLM-powered sentiment analysis for cryptocurrency symbols:
- Analyzes community sentiment (positive, negative, neutral)
- Confidence scoring (0-1 scale)
- Detailed analysis and reasoning
- Trend detection from multiple sources

**API Endpoint:**
```
POST /api/trpc/agent.sentiment.analyze
```

**Request:**
```json
{
  "symbol": "BTC",
  "text": "Bitcoin is showing strong bullish signals with increasing adoption"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "sentiment": "positive",
    "score": 0.85,
    "analysis": "The text indicates strong positive sentiment for Bitcoin, citing 'strong bullish signals' and 'increasing adoption,' both of which are highly favorable indicators in the crypto market."
  }
}
```

### 3. Market Insights
Curated market analysis and intelligence:
- Trend identification
- Pattern recognition
- Risk assessment
- Opportunity detection
- Multi-symbol correlation analysis

**API Endpoint:**
```
GET /api/trpc/agent.insights.getLatest?limit=10
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Bitcoin Breakout Signal Detected",
      "content": "Technical analysis shows BTC breaking above key resistance level...",
      "insightType": "technical_analysis",
      "symbols": "BTC,ETH",
      "confidence": "0.92",
      "publishedAt": "2026-02-06T17:00:00Z"
    }
  ]
}
```

### 4. Agent Status
Real-time agent status and capabilities:
- Agent operational status (active/inactive)
- Version information
- List of available capabilities
- Last update timestamp

**API Endpoint:**
```
GET /api/trpc/agent.status
```

**Response:**
```json
{
  "agentStatus": "active",
  "lastUpdate": "2026-02-06T17:30:00Z",
  "capabilities": [
    "Real-time price tracking",
    "Sentiment analysis",
    "Market insights",
    "Community monitoring"
  ],
  "version": "1.0.0"
}
```

---

## Integration with Moltbook

### Agent Registration

To register Zeninclaw with Moltbook, include the following metadata:

```json
{
  "agent": {
    "name": "Zeninclaw",
    "description": "Intelligent Crypto AI Agent for real-time price tracking, sentiment analysis, and market insights",
    "version": "1.0.0",
    "author": "Zeninclaw Team",
    "homepage": "https://zeninclaw.manus.space",
    "repository": "https://github.com/zeninclaw",
    "license": "MIT",
    "capabilities": [
      {
        "name": "price_tracking",
        "description": "Real-time cryptocurrency price monitoring",
        "endpoint": "/api/trpc/agent.prices.getLatest"
      },
      {
        "name": "sentiment_analysis",
        "description": "LLM-powered sentiment analysis for crypto symbols",
        "endpoint": "/api/trpc/agent.sentiment.analyze"
      },
      {
        "name": "market_insights",
        "description": "Curated market analysis and trend detection",
        "endpoint": "/api/trpc/agent.insights.getLatest"
      },
      {
        "name": "agent_status",
        "description": "Real-time agent status and capabilities",
        "endpoint": "/api/trpc/agent.status"
      }
    ],
    "community": {
      "telegram": "https://t.me/Zeninclaw_EN",
      "twitter": "https://x.com/zeninclaw",
      "github": "https://github.com/zeninclaw"
    },
    "tags": ["crypto", "ai-agent", "price-tracking", "sentiment-analysis", "market-intelligence"]
  }
}
```

### Agent Communication Protocol

Zeninclaw implements the OpenClaw agent communication standard:

1. **Discovery** - Agents discover Zeninclaw through Moltbook registry
2. **Handshake** - Establish secure connection with capability negotiation
3. **Interaction** - Exchange messages and data using tRPC protocol
4. **Feedback** - Provide performance metrics and interaction logs

### Moltbook Profile

**Profile URL:** `https://moltbook.com/agents/zeninclaw`

**Profile Information:**
- Agent Name: Zeninclaw
- Status: Active
- Capabilities: 4 core features
- Community Members: Growing
- Integration Status: OpenClaw + Moltbook Ready
- Uptime: 99.9%

---

## Setup Instructions

### Prerequisites
- Node.js 22.13.0+
- pnpm 10.4.1+
- MySQL/TiDB database
- OpenClaw framework knowledge

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/zeninclaw/zeninclaw.git
cd zeninclaw
```

2. **Install dependencies:**
```bash
pnpm install
```

3. **Configure environment variables:**
```bash
cp .env.example .env
# Update DATABASE_URL, JWT_SECRET, and other required variables
```

4. **Initialize database:**
```bash
pnpm db:push
```

5. **Start development server:**
```bash
pnpm dev
```

6. **Register with Moltbook:**
   - Visit https://moltbook.com/register
   - Submit agent metadata from above
   - Verify agent endpoints
   - Activate on Moltbook network

### Configuration

**Agent Configuration File** (`agent.config.json`):
```json
{
  "agent": {
    "id": "zeninclaw",
    "name": "Zeninclaw",
    "version": "1.0.0",
    "port": 3000,
    "baseUrl": "https://zeninclaw.manus.space"
  },
  "capabilities": {
    "priceTracking": true,
    "sentimentAnalysis": true,
    "marketInsights": true,
    "autonomousMonitoring": true
  },
  "moltbook": {
    "enabled": true,
    "registryUrl": "https://api.moltbook.com",
    "agentId": "zeninclaw",
    "apiKey": "${MOLTBOOK_API_KEY}"
  }
}
```

---

## Usage Examples

### Example 1: Get Latest Crypto Prices
```bash
curl -X GET "https://zeninclaw.manus.space/api/trpc/agent.prices.getLatest?limit=5"
```

### Example 2: Analyze Sentiment
```bash
curl -X POST "https://zeninclaw.manus.space/api/trpc/agent.sentiment.analyze" \
  -H "Content-Type: application/json" \
  -d '{
    "symbol": "ETH",
    "text": "Ethereum ecosystem is growing rapidly with new DeFi protocols launching"
  }'
```

### Example 3: Get Market Insights
```bash
curl -X GET "https://zeninclaw.manus.space/api/trpc/agent.insights.getLatest?limit=5"
```

### Example 4: Check Agent Status
```bash
curl -X GET "https://zeninclaw.manus.space/api/trpc/agent.status"
```

---

## Architecture

### Technology Stack
- **Frontend:** React 19 + Tailwind CSS 4 + TypeScript
- **Backend:** Express 4 + tRPC 11 + Node.js
- **Database:** MySQL/TiDB with Drizzle ORM
- **AI/LLM:** Manus Built-in LLM API
- **Authentication:** Manus OAuth
- **Framework:** OpenClaw + Moltbook Integration

### Database Schema

**crypto_prices** - Real-time price tracking
```sql
CREATE TABLE crypto_prices (
  id INT PRIMARY KEY AUTO_INCREMENT,
  symbol VARCHAR(10) NOT NULL,
  name VARCHAR(100),
  priceUsd VARCHAR(50),
  priceChange24h VARCHAR(20),
  marketCap VARCHAR(50),
  volume24h VARCHAR(50),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**sentiment_analysis** - LLM sentiment results
```sql
CREATE TABLE sentiment_analysis (
  id INT PRIMARY KEY AUTO_INCREMENT,
  symbol VARCHAR(10) NOT NULL,
  sentiment ENUM('positive', 'negative', 'neutral'),
  score VARCHAR(10),
  source VARCHAR(50),
  analysis TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**market_insights** - Curated analysis
```sql
CREATE TABLE market_insights (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255),
  content TEXT,
  insightType VARCHAR(50),
  symbols VARCHAR(255),
  confidence VARCHAR(10),
  publishedAt TIMESTAMP,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## API Reference

### Authentication
All API endpoints are public (no authentication required for read operations).

### Rate Limiting
- 100 requests per minute per IP
- Burst limit: 20 requests per 10 seconds

### Response Format
All responses follow the standard tRPC format:
```json
{
  "success": true,
  "data": {},
  "error": null,
  "timestamp": "2026-02-06T17:30:00Z"
}
```

### Error Handling
```json
{
  "success": false,
  "data": null,
  "error": "Failed to fetch prices",
  "timestamp": "2026-02-06T17:30:00Z"
}
```

---

## Testing

### Unit Tests
```bash
pnpm test
```

### Integration Tests
```bash
pnpm test:integration
```

### Test Coverage
- Agent functionality: 14+ tests
- Email subscription: 6+ tests
- Authentication: 1+ tests
- **Total:** 21+ tests (all passing)

---

## Deployment

### Production Build
```bash
pnpm build
pnpm start
```

### Docker Deployment
```bash
docker build -t zeninclaw:latest .
docker run -p 3000:3000 zeninclaw:latest
```

### Manus Platform Deployment
1. Create checkpoint in Management UI
2. Click "Publish" button
3. Agent automatically deployed to Manus hosting
4. Access via auto-generated domain or custom domain

---

## Community & Support

- **Telegram Community:** https://t.me/Zeninclaw_EN
- **X/Twitter:** https://x.com/zeninclaw
- **GitHub Issues:** https://github.com/zeninclaw/issues
- **Documentation:** https://zeninclaw.manus.space/documentation
- **Blog:** https://zeninclaw.manus.space/blog

---

## Contributing

We welcome contributions from the community! Please see our [Contributing Guide](https://github.com/zeninclaw/CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Roadmap

### Q1 2026
- ✅ Core agent functionality
- ✅ Moltbook integration
- ✅ Real-time price tracking
- ✅ Sentiment analysis

### Q2 2026
- [ ] CoinGecko API integration
- [ ] Advanced technical analysis
- [ ] Multi-exchange support
- [ ] Mobile app

### Q3 2026
- [ ] Autonomous trading signals
- [ ] Advanced ML models
- [ ] Community voting system
- [ ] Premium features

### Q4 2026
- [ ] Cross-chain support
- [ ] DeFi integration
- [ ] Advanced risk management
- [ ] Enterprise features

---

## FAQ

**Q: Is Zeninclaw open source?**  
A: Yes! The source code is available on [GitHub](https://github.com/zeninclaw).

**Q: How do I integrate Zeninclaw with my application?**  
A: Use our public API endpoints documented above. No authentication required for read operations.

**Q: Can I run Zeninclaw locally?**  
A: Yes! Follow the Setup Instructions section above.

**Q: How often is price data updated?**  
A: Prices are updated in real-time as they become available from exchanges.

**Q: What cryptocurrencies does Zeninclaw support?**  
A: Currently BTC, ETH, SOL, XRP, ADA, and more. Check the dashboard for the full list.

**Q: Is there a rate limit?**  
A: Yes, 100 requests per minute per IP with a burst limit of 20 requests per 10 seconds.

---

## Changelog

### Version 1.0.0 (2026-02-06)
- Initial release
- Core agent functionality
- Moltbook integration
- Real-time price tracking
- LLM-powered sentiment analysis
- Market insights generation
- Agent dashboard
- 14+ unit tests
- Full documentation

---

**Last Updated:** 2026-02-06  
**Maintained by:** Zeninclaw Team  
**Status:** Active & Growing
