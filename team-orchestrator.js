const { OpenAI } = require('openai');
require('dotenv').config();

class BusinessOpportunityEvaluator {
  constructor(apiKey = null) {
    const effectiveApiKey = apiKey || process.env.OPENAI_API_KEY;
    if (!effectiveApiKey) {
      throw new Error("OpenAI API key is required. Please provide it as a parameter or set OPENAI_API_KEY environment variable.");
    }

    this.openai = new OpenAI({
      apiKey: effectiveApiKey,
    });

    // Initialize the three specialized agents
    this.marketResearcher = new MarketResearchAgent(this.openai);
    this.competitiveAnalyst = new CompetitiveAnalysisAgent(this.openai);
    this.financialAnalyst = new FinancialAnalysisAgent(this.openai);

    this.findings = {
      market: null,
      competitive: null,
      financial: null
    };
  }

  async evaluateOpportunity(opportunityDescription) {
    console.log('Starting business opportunity evaluation...\n');

    // Run all three agents in parallel to gather initial findings
    const [marketResults, competitiveResults, financialResults] = await Promise.all([
      this.marketResearcher.analyze(opportunityDescription),
      this.competitiveAnalyst.analyze(opportunityDescription),
      this.financialAnalyst.analyze(opportunityDescription)
    ]);

    // Store findings
    this.findings.market = marketResults;
    this.findings.competitive = competitiveResults;
    this.findings.financial = financialResults;

    // Share findings between agents
    console.log('\nSharing findings between agents for cross-validation...\n');

    const updatedMarketResults = await this.marketResearcher.reviewFindings(
      opportunityDescription,
      this.findings.competitive,
      this.findings.financial
    );

    const updatedCompetitiveResults = await this.competitiveAnalyst.reviewFindings(
      opportunityDescription,
      this.findings.market,
      this.findings.financial
    );

    const updatedFinancialResults = await this.financialAnalyst.reviewFindings(
      opportunityDescription,
      this.findings.market,
      this.findings.competitive
    );

    // Generate unified brief
    const unifiedBrief = await this.generateUnifiedBrief(
      updatedMarketResults,
      updatedCompetitiveResults,
      updatedFinancialResults,
      opportunityDescription
    );

    return {
      marketResearch: updatedMarketResults,
      competitiveAnalysis: updatedCompetitiveResults,
      financialAnalysis: updatedFinancialResults,
      unifiedBrief
    };
  }

  async generateUnifiedBrief(marketFindings, competitiveFindings, financialFindings, opportunity) {
    const prompt = `
      Based on the following analyses of the business opportunity "${opportunity}", create a unified executive brief:

      MARKET RESEARCH FINDINGS:
      ${JSON.stringify(marketFindings, null, 2)}

      COMPETITIVE ANALYSIS FINDINGS:
      ${JSON.stringify(competitiveFindings, null, 2)}

      FINANCIAL ANALYSIS FINDINGS:
      ${JSON.stringify(financialFindings, null, 2)}

      Create a cohesive executive brief that synthesizes all three perspectives into a comprehensive assessment. Include:
      1. Executive Summary
      2. Market Opportunity Size & Trends
      3. Competitive Landscape & Differentiation Opportunities
      4. Financial Projections & Investment Requirements
      5. Key Risks & Mitigation Strategies
      6. Recommendation (Pursue/Don't Pursue/Pursue with Conditions)

      Format as a well-structured document with clear sections.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 2000
    });

    return response.choices[0].message.content;
  }
}

class MarketResearchAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
    console.log('Market Research Agent analyzing...\n');

    const prompt = `
      As a market research expert, analyze the following business opportunity: ${opportunity}

      Provide detailed analysis covering:
      1. Total Addressable Market (TAM), Serviceable Addressable Market (SAM), and Serviceable Obtainable Market (SOM)
      2. Current market size and growth trends
      3. Target customer segments and their characteristics
      4. Market drivers and barriers to entry
      5. Emerging trends that could impact the opportunity
      6. Geographic considerations

      Use specific data points and credible sources where possible.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 1200
    });

    return {
      analysis: response.choices[0].message.content,
      timestamp: new Date().toISOString()
    };
  }

  async reviewFindings(opportunity, competitiveFindings, financialFindings) {
    console.log('Market Research Agent reviewing shared findings...\n');

    const prompt = `
      As a market research expert, review your original analysis of "${opportunity}" in light of the following:

      COMPETITIVE ANALYSIS:
      ${JSON.stringify(competitiveFindings.analysis, null, 2)}

      FINANCIAL ANALYSIS:
      ${JSON.stringify(financialFindings.analysis, null, 2)}

      Consider how these insights affect your market sizing, trend analysis, and customer segment assessments.
      Update your analysis to incorporate relevant competitive and financial insights.
      Highlight any adjustments to your original market projections based on the additional information.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1200
    });

    return {
      analysis: response.choices[0].message.content,
      originalAnalysis: competitiveFindings,
      timestamp: new Date().toISOString()
    };
  }
}

class CompetitiveAnalysisAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
    console.log('Competitive Analysis Agent analyzing...\n');

    // Check if the opportunity is related to AI-powered customer service tools
    const isCustomerServiceOpportunity = opportunity.toLowerCase().includes('customer service') || 
                                         opportunity.toLowerCase().includes('ai-powered customer') ||
                                         opportunity.toLowerCase().includes('ai customer service') ||
                                         opportunity.toLowerCase().includes('customer support');

    let prompt;
    if (isCustomerServiceOpportunity) {
      // Specialized analysis for AI-powered customer service tools
      prompt = `
        As a competitive analysis expert, analyze the competitive landscape for AI-powered customer service tools: ${opportunity}

        Focus on analyzing these key competitor segments:
        1. Enterprise Players: Major enterprise solutions like Salesforce, Microsoft, Oracle, SAP, Zendesk, ServiceNow
        2. SMB Solutions: Small-medium business focused tools like HubSpot, Intercom, Drift, Freshworks, Zoho
        3. Innovative Startups: Emerging AI customer service companies like Ada, DigitalGenius, Tars, Kore.ai
        4. Tech Giants: Big tech offerings like Google, Amazon, Microsoft, IBM Watson Assistant
        
        For each segment, provide analysis covering:
        - Key players and their market positions
        - Feature sets and capabilities
        - Pricing models and target markets
        - Competitive advantages and weaknesses
        - Market share and growth trends
        - Innovation focus areas
        - Integration capabilities

        Use specific company names, product names, and competitive positioning where possible.
      `;
    } else {
      // General competitive analysis for other opportunities
      prompt = `
        As a competitive analysis expert, analyze the competitive landscape for: ${opportunity}

        Provide detailed analysis covering:
        1. Direct competitors and their market positions
        2. Indirect competitors and substitute products/services
        3. Competitive advantages and disadvantages of existing players
        4. Market share distribution
        5. Pricing strategies of competitors
        6. Weaknesses and gaps in the current market offerings
        7. Barriers to entry and competitive moats
        8. Potential for new entrants

        Use specific company names, market data, and competitive positioning where possible.
      `;
    }

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 1200
    });

    return {
      analysis: response.choices[0].message.content,
      timestamp: new Date().toISOString()
    };
  }

  async reviewFindings(opportunity, marketFindings, financialFindings) {
    console.log('Competitive Analysis Agent reviewing shared findings...\n');

    const prompt = `
      As a competitive analysis expert, review your original analysis of "${opportunity}" in light of the following:

      MARKET RESEARCH:
      ${JSON.stringify(marketFindings.analysis, null, 2)}

      FINANCIAL ANALYSIS:
      ${JSON.stringify(financialFindings.analysis, null, 2)}

      Consider how market size and financial constraints affect your competitive analysis.
      Evaluate how market trends might shift competitive dynamics.
      Assess the financial viability of different competitive strategies.
      Update your analysis to reflect these integrated insights.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1200
    });

    return {
      analysis: response.choices[0].message.content,
      originalAnalysis: marketFindings,
      timestamp: new Date().toISOString()
    };
  }
}

class FinancialAnalysisAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
    console.log('Financial Analysis Agent analyzing...\n');

    const prompt = `
      As a financial analyst, analyze the financial aspects of: ${opportunity}

      Provide detailed analysis covering:
      1. Startup and operational costs (fixed and variable)
      2. Revenue models and pricing strategies
      3. Projected revenue streams over 3-5 years
      4. Break-even analysis and timeline
      5. Capital requirements and funding needs
      6. Profitability projections
      7. Risk-adjusted return metrics (NPV, IRR)
      8. Sensitivity analysis for key variables

      Include specific financial figures, projections, and calculations where possible.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 1200
    });

    return {
      analysis: response.choices[0].message.content,
      timestamp: new Date().toISOString()
    };
  }

  async reviewFindings(opportunity, marketFindings, competitiveFindings) {
    console.log('Financial Analysis Agent reviewing shared findings...\n');

    const prompt = `
      As a financial analyst, review your original analysis of "${opportunity}" in light of the following:

      MARKET RESEARCH:
      ${JSON.stringify(marketFindings.analysis, null, 2)}

      COMPETITIVE ANALYSIS:
      ${JSON.stringify(competitiveFindings.analysis, null, 2)}

      Adjust your financial projections based on market size and competitive landscape insights.
      Consider how competitive pressures might affect pricing and margins.
      Evaluate how market adoption rates might impact your financial timelines.
      Update your financial models to reflect the market and competitive realities.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1200
    });

    return {
      analysis: response.choices[0].message.content,
      originalAnalysis: marketFindings,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = BusinessOpportunityEvaluator;