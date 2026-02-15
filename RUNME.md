# Business Opportunity Evaluator Setup Instructions

## Overview
This system includes two AI agent teams that evaluate business opportunities:

### Primary Agent Team (Market-Focused):
- Market Researcher: Sizes the opportunity and identifies market trends
- Competitive Analyst: Maps existing players and identifies their weaknesses
- Financial Analyst: Estimates costs, revenue potential, and breakeven

### Parallel Agent Team (Business-Focused):
- Consultant: Provides strategic business advice and operational recommendations
- Customer Dealing: Focuses on customer relations, acquisition, and retention
- Researcher: Conducts market research, competitive analysis, and industry intelligence

All agents share findings with each other before producing a unified brief.

## Setup

### 1. Install dependencies:
```bash
npm install
```

### 2. Set up your OpenAI API key:
Copy .env.example to .env and add your API key:
```bash
cp .env.example .env
```
Then edit .env to add your OpenAI API key

### 3. Run the evaluations:

**Primary Agent Team (Market-Focused):**
```bash
npm run evaluate
```

**Parallel Agent Team (Business-Focused):**
```bash
npm run parallel
```

## Available Commands

### Main Evaluations:
- `npm run evaluate` - Run the market-focused agent team
- `npm run parallel` - Run the business-focused parallel agent team
- `npm run start` - Alias for evaluate script

### Testing:
- `npm test` or `node test.js` - Test the primary agent team
- `npm run test-parallel` or `node parallel_test.js` - Test the parallel agent team

### Examples:
- `node example.js` - Show example usage structure
- `node parallel_example.js` - Run the parallel agent example

## Customization

To evaluate a different business opportunity:
- For primary team: Modify the opportunity variable in `evaluate.js`
- For parallel team: Modify the opportunity variable in `parallel_example.js`

## Output

The system will produce:
- Detailed analysis from each agent perspective
- Cross-validated findings after agent collaboration
- Unified executive brief with strategic recommendations
- Structured sections covering market, competitive, and financial aspects
- Risk assessment and mitigation strategies
- Clear action-oriented recommendations