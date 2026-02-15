const { OpenAI } = require('openai');
require('dotenv').config();

class IndividualAgents {
  constructor(apiKey = null) {
    const effectiveApiKey = apiKey || process.env.OPENAI_API_KEY;
    if (!effectiveApiKey) {
      throw new Error("OpenAI API key is required. Please provide it as a parameter or set OPENAI_API_KEY environment variable.");
    }

    this.openai = new OpenAI({
      apiKey: effectiveApiKey,
    });

    // Initialize individual agents
    this.marketResearcher = new MarketResearchAgent(this.openai);
    this.competitiveAnalyst = new CompetitiveAnalysisAgent(this.openai);
    this.financialAnalyst = new FinancialAnalysisAgent(this.openai);
    this.consultant = new ConsultantAgent(this.openai);
    this.customerDealing = new CustomerDealingAgent(this.openai);
    this.researcher = new ResearcherAgent(this.openai);
  }

  // Methods to interact with individual agents from the primary team
  async talkToMarketResearcher(query, opportunity = "general business opportunity") {
    return await this.marketResearcher.individualQuery(query, opportunity);
  }

  async talkToCompetitiveAnalyst(query, opportunity = "general business opportunity") {
    return await this.competitiveAnalyst.individualQuery(query, opportunity);
  }

  async talkToFinancialAnalyst(query, opportunity = "general business opportunity") {
    return await this.financialAnalyst.individualQuery(query, opportunity);
  }

  // Methods to interact with individual agents from the parallel team
  async talkToConsultant(query, opportunity = "general business opportunity") {
    return await this.consultant.individualQuery(query, opportunity);
  }

  async talkToCustomerDealing(query, opportunity = "general business opportunity") {
    return await this.customerDealing.individualQuery(query, opportunity);
  }

  async talkToResearcher(query, opportunity = "general business opportunity") {
    return await this.researcher.individualQuery(query, opportunity);
  }
}

class MarketResearchAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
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

  async individualQuery(query, opportunity) {
    console.log('Market Research Agent responding to individual query...\n');

    const prompt = `
      As a market research expert, please answer this specific question about the business opportunity "${opportunity}":

      Question: ${query}

      Provide a focused and detailed response based on market research principles and best practices.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 1000
    });

    return {
      response: response.choices[0].message.content,
      timestamp: new Date().toISOString(),
      agent: 'Market Research Agent'
    };
  }

  async reviewFindings(opportunity, competitiveFindings, financialFindings) {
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
    const prompt = `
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

  async individualQuery(query, opportunity) {
    console.log('Competitive Analysis Agent responding to individual query...\n');

    const prompt = `
      As a competitive analysis expert, please answer this specific question about the business opportunity "${opportunity}":

      Question: ${query}

      Provide a focused and detailed response based on competitive analysis principles and market intelligence.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 1000
    });

    return {
      response: response.choices[0].message.content,
      timestamp: new Date().toISOString(),
      agent: 'Competitive Analysis Agent'
    };
  }

  async reviewFindings(opportunity, marketFindings, financialFindings) {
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

  async individualQuery(query, opportunity) {
    console.log('Financial Analysis Agent responding to individual query...\n');

    const prompt = `
      As a financial analyst, please answer this specific question about the business opportunity "${opportunity}":

      Question: ${query}

      Provide a focused and detailed response based on financial analysis principles and modeling.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 1000
    });

    return {
      response: response.choices[0].message.content,
      timestamp: new Date().toISOString(),
      agent: 'Financial Analysis Agent'
    };
  }

  async reviewFindings(opportunity, marketFindings, competitiveFindings) {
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

class ConsultantAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
    const prompt = `
      As a business consultant, analyze the following business opportunity: ${opportunity}

      Provide detailed analysis covering:
      1. Strategic positioning and competitive advantage
      2. Business model evaluation and scalability potential
      3. Operational requirements and resource needs
      4. Implementation roadmap and key milestones
      5. Success metrics and KPIs to track
      6. Potential challenges and mitigation strategies
      7. Organizational structure recommendations

      Use strategic consulting frameworks and best practices.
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

  async individualQuery(query, opportunity) {
    console.log('Consultant Agent responding to individual query...\n');

    const prompt = `
      As a business consultant, please answer this specific question about the business opportunity "${opportunity}":

      Question: ${query}

      Provide a focused and detailed response based on strategic consulting principles.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 1000
    });

    return {
      response: response.choices[0].message.content,
      timestamp: new Date().toISOString(),
      agent: 'Consultant Agent'
    };
  }

  async reviewFindings(opportunity, customerDealingFindings, researcherFindings) {
    const prompt = `
      As a business consultant, review your original analysis of "${opportunity}" in light of the following:

      CUSTOMER DEALING INSIGHTS:
      ${JSON.stringify(customerDealingFindings.analysis, null, 2)}

      RESEARCH DATA:
      ${JSON.stringify(researcherFindings.analysis, null, 2)}

      Consider how customer insights and research data affect your strategic recommendations.
      Adjust your strategic positioning, operational requirements, and implementation roadmap based on these insights.
      Refine your success metrics and risk mitigation strategies.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1200
    });

    return {
      analysis: response.choices[0].message.content,
      originalAnalysis: customerDealingFindings,
      timestamp: new Date().toISOString()
    };
  }
}

class CustomerDealingAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
    const prompt = `
      As a customer relations and sales expert, analyze the following business opportunity: ${opportunity}

      Provide detailed analysis covering:
      1. Target customer identification and segmentation
      2. Customer acquisition strategies and channels
      3. Customer retention and loyalty programs
      4. Sales process and conversion optimization
      5. Customer service requirements and support structure
      6. Pricing strategy and value proposition
      7. Customer feedback loops and improvement mechanisms

      Focus on customer-facing operations and relationship management.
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

  async individualQuery(query, opportunity) {
    console.log('Customer Dealing Agent responding to individual query...\n');

    const prompt = `
      As a customer relations and sales expert, please answer this specific question about the business opportunity "${opportunity}":

      Question: ${query}

      Provide a focused and detailed response based on customer relationship management principles.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 1000
    });

    return {
      response: response.choices[0].message.content,
      timestamp: new Date().toISOString(),
      agent: 'Customer Dealing Agent'
    };
  }

  async reviewFindings(opportunity, consultantFindings, researcherFindings) {
    const prompt = `
      As a customer relations and sales expert, review your original analysis of "${opportunity}" in light of the following:

      CONSULTANT STRATEGY:
      ${JSON.stringify(consultantFindings.analysis, null, 2)}

      RESEARCH DATA:
      ${JSON.stringify(researcherFindings.analysis, null, 2)}

      Consider how strategic recommendations and research insights affect your customer approach.
      Adjust your customer segmentation, acquisition strategies, and service models based on strategic and market intelligence.
      Align your pricing and value proposition with market realities and strategic goals.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1200
    });

    return {
      analysis: response.choices[0].message.content,
      originalAnalysis: consultantFindings,
      timestamp: new Date().toISOString()
    };
  }
}

class ResearcherAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
    const prompt = `
      As a business researcher, analyze the following business opportunity: ${opportunity}

      Provide detailed analysis covering:
      1. Market size, trends, and growth projections
      2. Competitive landscape and positioning
      3. Industry regulations and compliance requirements
      4. Technology trends and innovations affecting the space
      5. Economic factors and market conditions
      6. SWOT analysis (Strengths, Weaknesses, Opportunities, Threats)
      7. Market entry barriers and opportunities

      Use factual data, statistics, and research methodologies.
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

  async individualQuery(query, opportunity) {
    console.log('Researcher Agent responding to individual query...\n');

    const prompt = `
      As a business researcher, please answer this specific question about the business opportunity "${opportunity}":

      Question: ${query}

      Provide a focused and detailed response based on research methodologies and market intelligence.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 1000
    });

    return {
      response: response.choices[0].message.content,
      timestamp: new Date().toISOString(),
      agent: 'Researcher Agent'
    };
  }

  async reviewFindings(opportunity, consultantFindings, customerDealingFindings) {
    const prompt = `
      As a business researcher, review your original analysis of "${opportunity}" in light of the following:

      CONSULTANT STRATEGY:
      ${JSON.stringify(consultantFindings.analysis, null, 2)}

      CUSTOMER DEALING INSIGHTS:
      ${JSON.stringify(customerDealingFindings.analysis, null, 2)}

      Consider how strategic recommendations and customer insights affect your market research.
      Adjust your market sizing, competitive analysis, and opportunity assessment based on strategic and customer intelligence.
      Refine your SWOT analysis and market entry recommendations.
    `;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1200
    });

    return {
      analysis: response.choices[0].message.content,
      originalAnalysis: consultantFindings,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = IndividualAgents;