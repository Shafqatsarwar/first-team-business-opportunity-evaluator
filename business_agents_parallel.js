const { OpenAI } = require('openai');
require('dotenv').config();

class BusinessAgentTeam {
  constructor(apiKey = null) {
    const effectiveApiKey = apiKey || process.env.OPENAI_API_KEY;
    if (!effectiveApiKey) {
      throw new Error("OpenAI API key is required. Please provide it as a parameter or set OPENAI_API_KEY environment variable.");
    }

    this.openai = new OpenAI({
      apiKey: effectiveApiKey,
    });

    // Initialize the three specialized agents that work in parallel
    this.consultant = new ConsultantAgent(this.openai);
    this.customerDealing = new CustomerDealingAgent(this.openai);
    this.researcher = new ResearcherAgent(this.openai);

    this.findings = {
      consultant: null,
      customerDealing: null,
      researcher: null
    };
  }

  async evaluateBusinessOpportunity(businessOpportunity) {
    console.log('Starting business opportunity evaluation with parallel agents...\n');

    // Run all three agents in parallel (simultaneously)
    const [consultantResults, customerDealingResults, researcherResults] = await Promise.all([
      this.consultant.analyze(businessOpportunity),
      this.customerDealing.analyze(businessOpportunity),
      this.researcher.analyze(businessOpportunity)
    ]);

    // Store findings
    this.findings.consultant = consultantResults;
    this.findings.customerDealing = customerDealingResults;
    this.findings.researcher = researcherResults;

    // Share findings between agents
    console.log('\nSharing findings between agents for cross-validation...\n');

    const updatedConsultantResults = await this.consultant.reviewFindings(
      businessOpportunity,
      this.findings.customerDealing,
      this.findings.researcher
    );

    const updatedCustomerDealingResults = await this.customerDealing.reviewFindings(
      businessOpportunity,
      this.findings.consultant,
      this.findings.researcher
    );

    const updatedResearcherResults = await this.researcher.reviewFindings(
      businessOpportunity,
      this.findings.consultant,
      this.findings.customerDealing
    );

    // Generate unified brief
    const unifiedBrief = await this.generateUnifiedBrief(
      updatedConsultantResults,
      updatedCustomerDealingResults,
      updatedResearcherResults,
      businessOpportunity
    );

    return {
      consultantAnalysis: updatedConsultantResults,
      customerDealingAnalysis: updatedCustomerDealingResults,
      researcherAnalysis: updatedResearcherResults,
      unifiedBrief
    };
  }

  async generateUnifiedBrief(consultantFindings, customerDealingFindings, researcherFindings, opportunity) {
    const prompt = `
      Based on the following analyses of the business opportunity "${opportunity}", create a unified executive brief:

      CONSULTANT FINDINGS:
      ${JSON.stringify(consultantFindings, null, 2)}

      CUSTOMER DEALING FINDINGS:
      ${JSON.stringify(customerDealingFindings, null, 2)}

      RESEARCHER FINDINGS:
      ${JSON.stringify(researcherFindings, null, 2)}

      Create a cohesive executive brief that synthesizes all three perspectives into a comprehensive assessment. Include:
      1. Executive Summary
      2. Strategic Recommendations from Consultant
      3. Customer Insights and Market Approach
      4. Research Data and Market Intelligence
      5. Integrated Action Plan
      6. Risk Assessment and Mitigation
      7. Final Recommendation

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

class ConsultantAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
    console.log('Consultant Agent analyzing...\n');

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

  async reviewFindings(opportunity, customerDealingFindings, researcherFindings) {
    console.log('Consultant Agent reviewing shared findings...\n');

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
    console.log('Customer Dealing Agent analyzing...\n');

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

  async reviewFindings(opportunity, consultantFindings, researcherFindings) {
    console.log('Customer Dealing Agent reviewing shared findings...\n');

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
    console.log('Researcher Agent analyzing...\n');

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

  async reviewFindings(opportunity, consultantFindings, customerDealingFindings) {
    console.log('Researcher Agent reviewing shared findings...\n');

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

module.exports = BusinessAgentTeam;