# Business Opportunity Evaluator

This is an AI agent system designed to evaluate business opportunities from multiple angles. The system supports both collaborative team-based analysis and individual agent interactions. It includes market research, competitive analysis, financial modeling agents as well as consultant, customer dealing, and researcher agents.

## Table of Contents
- [Architecture](#architecture)
- [System Components](#system-components)
- [Setup](#setup)
- [Running the System](#running-the-system)
- [Agent Teams](#agent-teams)
- [Individual Agent Interaction](#individual-agent-interaction)
- [How It Works](#how-it-works)
- [Customization](#customization)
- [Output](#output)
- [Project Structure](#project-structure)

## Architecture

The system follows a flexible multi-agent architecture supporting both collaborative and individual agent interactions:

### Primary Agent Team (Market-Focused)
- Market Research Agent
- Competitive Analysis Agent
- Financial Analysis Agent
- Team Orchestrator

### Parallel Agent Team (Business-Focused)
- Consultant Agent
- Customer Dealing Agent
- Researcher Agent
- Team Orchestrator

### Individual Agent Access
- Direct interaction with any single agent
- Custom queries for specific insights
- Flexible agent selection

## System Components

### Core Files
- `team-orchestrator.js` - Coordinates agent workflows and manages communication
- `business_agents_parallel.js` - Implements the parallel agent team architecture
- `individual_agents.js` - Provides individual agent access functionality
- `evaluate.js` - Main entry point for the market-focused agent team
- `parallel_example.js` - Entry point for the parallel agent team
- `individual_demo.js` - Demonstrates individual agent interaction
- `test.js` - Tests for the primary agent team
- `parallel_test.js` - Tests for the parallel agent team

### Supporting Files
- `README.md` - This file with comprehensive documentation
- `RUNME.md` - Quick setup and usage instructions
- `architecture.md` - Detailed system architecture documentation
- `instructions.md` - Additional usage instructions
- `package.json` - Project dependencies and scripts
- `.env` - Environment variables (API keys)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with your OpenAI API key:
```
OPENAI_API_KEY=your_api_key_here
```

## Running the System

### Available Scripts

- **Primary Agent Team (Market-Focused)**:
  ```bash
  npm run evaluate
  # or
  npm run start
  ```

- **Parallel Agent Team (Business-Focused)**:
  ```bash
  npm run parallel
  ```

- **Individual Agent Interaction Demo**:
  ```bash
  npm run individual-demo
  ```

- **Direct Agent Communication**:
  ```bash
  npm run talk-to-researcher "Your specific question here" "Business opportunity context here"
  ```

- **Tests**:
  ```bash
  # Test primary agent team
  node test.js
  # or
  npm test

  # Test parallel agent team
  node parallel_test.js
  # or
  npm run test-parallel
  ```

### Custom Business Opportunity
To evaluate a different business opportunity:
- For primary team: Modify the `opportunity` variable in `evaluate.js`
- For parallel team: Modify the `opportunity` variable in `parallel_example.js`
- For individual agents: Pass the opportunity as a parameter to the agent methods

## Agent Teams

### 1. Market-Focused Agent Team
- **Market Research Agent**: Sizes the opportunity and identifies market trends
- **Competitive Analysis Agent**: Maps existing players and identifies weaknesses
- **Financial Analysis Agent**: Estimates costs, revenue potential, and breakeven

### 2. Business-Focused Parallel Agent Team
- **Consultant Agent**: Provides strategic business advice and operational recommendations
- **Customer Dealing Agent**: Focuses on customer relations, acquisition, and retention
- **Researcher Agent**: Conducts market research, competitive analysis, and industry intelligence

## Individual Agent Interaction

The system provides flexible access to individual agents for specific queries:

### Direct Method Calls
```javascript
const IndividualAgents = require('./individual_agents');
const agents = new IndividualAgents();

// Talk to the researcher agent about market analysis
const researcherResponse = await agents.talkToResearcher(
  "Analyze the market size and growth trends for this opportunity",
  "AI-powered virtual fitness platform"
);

// Talk to the market researcher about specific aspects
const marketResponse = await agents.talkToMarketResearcher(
  "What are the main customer segments?",
  "AI-powered virtual fitness platform"
);

// Talk to other agents
const consultantResponse = await agents.talkToConsultant("Your strategy question", "opportunity");
const customerResponse = await agents.talkToCustomerDealing("Your customer question", "opportunity");
const competitiveResponse = await agents.talkToCompetitiveAnalyst("Your competitive question", "opportunity");
const financialResponse = await agents.talkToFinancialAnalyst("Your financial question", "opportunity");
```

### Available Individual Agent Methods
- `talkToMarketResearcher(query, opportunity)`
- `talkToCompetitiveAnalyst(query, opportunity)`
- `talkToFinancialAnalyst(query, opportunity)`
- `talkToConsultant(query, opportunity)`
- `talkToCustomerDealing(query, opportunity)`
- `talkToResearcher(query, opportunity)`

### Command Line Interaction
You can also communicate with individual agents via command line:

```bash
# Talk to researcher agent
npm run talk-to-researcher "Analyze the market size and trends" "AI-powered virtual fitness platform"

# Or use Node.js directly
node -e "
const IndividualAgents = require('./individual_agents');
const agents = new IndividualAgents();
agents.talkToResearcher('Analyze the market size and trends', 'AI-powered virtual fitness platform')
.then(response => console.log(response.response));
"
```

## How It Works

### Primary Agent Team Workflow
1. Each agent independently analyzes the business opportunity from their specialized perspective
2. Agents share their findings with each other for cross-validation and refinement
3. Each agent updates their analysis based on insights from the other agents
4. The orchestrator creates a unified executive brief synthesizing all perspectives

### Parallel Agent Team Workflow
1. All three agents work simultaneously (in parallel) to analyze the opportunity
2. Each agent focuses on their specialized domain (consulting, customer relations, research)
3. Agents share findings and cross-validate insights
4. A unified executive brief is generated from all three perspectives

### Individual Agent Interaction
1. Select a specific agent (Researcher, Market Analyst, Consultant, etc.)
2. Provide your specific query or question
3. Receive focused expertise from that particular agent
4. Get detailed, specialized response without team collaboration

All systems feature:
- Parallel processing for initial analyses
- Information sharing and cross-validation (for team modes)
- Iterative refinement based on other agents' insights (for team modes)
- Specialized expertise for individual queries
- Unified or focused output with recommendations

## Customization

### Modifying Agent Behavior
- Adjust prompts in agent class methods to change analytical focus
- Modify temperature and token settings in API calls for different output styles
- Update analysis parameters in each agent's `analyze()` and `reviewFindings()` methods

### Adding New Agent Types
- Extend the base agent pattern with new specialized agent classes
- Update the orchestrator to include new agent types
- Modify the unified brief generation to incorporate new perspectives

### Individual Agent Queries
- Customize the `individualQuery` methods in each agent class
- Modify prompts to focus on specific types of questions
- Adjust response formats for individual interactions

## Output

### Team-Based Analysis
The system produces:
- Detailed analysis from each agent perspective
- Cross-validated findings after agent collaboration
- Unified executive brief with strategic recommendations
- Structured sections covering market, competitive, and financial aspects
- Risk assessment and mitigation strategies
- Clear action-oriented recommendations

### Individual Agent Responses
For individual queries, the system provides:
- Focused expertise from the selected agent
- Detailed response tailored to the specific question
- Specialized knowledge in the agent's domain
- Direct and concise answers without team collaboration

## Project Structure

```
business-opportunity-evaluator/
├── team-orchestrator.js          # Main orchestration logic
├── business_agents_parallel.js   # Parallel agent team implementation
├── individual_agents.js          # Individual agent access functionality
├── evaluate.js                   # Primary agent team entry point
├── parallel_example.js           # Parallel agent team entry point
├── individual_demo.js            # Individual agent interaction demonstration
├── test.js                       # Primary agent team tests
├── parallel_test.js              # Parallel agent team tests
├── README.md                     # Project documentation
├── RUNME.md                      # Quick start guide
├── architecture.md               # Detailed architecture overview
├── instructions.md               # Usage instructions
├── package.json                  # Dependencies and scripts
├── .env.example                  # API key template
└── .env                          # Local API keys (gitignored)
```