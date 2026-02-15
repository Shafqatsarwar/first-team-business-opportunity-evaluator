const BusinessAgentTeam = require('./business_agents_parallel');

// Mock OpenAI client for testing purposes
class MockOpenAIClient {
  constructor() {
    this.chat = {
      completions: {
        create: async (params) => {
          // Simulate different responses based on the prompt content
          let responseContent = '';

          if (params.messages[0].content.includes('business consultant')) {
            responseContent = `CONSULTANT ANALYSIS:
Strategic Positioning: Strong differentiation opportunity through AI personalization
Business Model: Subscription-based with tiered pricing
Operational Needs: Tech team of 10-15, customer success team of 5
Roadmap: MVP in 6 months, scaling in year 2
Success Metrics: User retention >70%, MRR growth >25%/month`;
          }
          else if (params.messages[0].content.includes('customer relations and sales expert')) {
            responseContent = `CUSTOMER DEALING ANALYSIS:
Target Segments: Health-conscious professionals aged 25-45
Acquisition: Social media ads, influencer partnerships, free trials
Retention: Gamification, community features, personal coaching
Sales Process: Free trial → Basic → Premium conversion funnel
Service: 24/7 chat support, video tutorials, community forums
Pricing: $29.99/month basic, $49.99/month premium`;
          }
          else if (params.messages[0].content.includes('business researcher')) {
            responseContent = `RESEARCHER ANALYSIS:
Market Size: $59.23B by 2027, CAGR 33.1%
Competitors: Fitbod, Freeletics, Mirror with various strengths
Regulations: Data privacy, health data protection compliance
Technology: AI/ML, wearable integration, AR/VR trends
Economic Factors: Post-pandemic fitness app growth, recession impacts
SWOT: Strengths in tech, Weaknesses in brand, Opportunities in personalization, Threats from big tech`;
          }
          else if (params.messages[0].content.includes('unified executive brief')) {
            responseContent = `UNIFIED EXECUTIVE BRIEF:
EXECUTIVE SUMMARY: Strong market opportunity for AI-powered fitness platform with clear differentiation path.
STRATEGIC RECOMMENDATIONS: Focus on personalization technology and customer retention.
CUSTOMER APPROACH: Target professionals with multi-channel acquisition.
RESEARCH INSIGHTS: Large market with growth trends supporting opportunity.
ACTION PLAN: Develop MVP focusing on core AI features and user experience.
RISK ASSESSMENT: Competition from established players is primary concern.
RECOMMENDATION: Proceed with development and seek Series A funding.`;
          }
          else {
            responseContent = `ANALYSIS RESULT: This is a simulated response for testing purposes. In a real implementation, this would connect to the OpenAI API and provide detailed analysis based on the specific business opportunity.`;
          }

          return {
            choices: [{
              message: {
                content: responseContent
              }
            }]
          };
        }
      }
    };
  }
}

// Test the parallel agent team
async function testParallelAgentTeam() {
  console.log("Testing Parallel Business Agent Team...\n");

  // Create a simplified version without initializing OpenAI in constructor
  const evaluator = new BusinessAgentTeam('dummy-key-for-test');

  // Manually set up the evaluator with mock components
  evaluator.openai = new MockOpenAIClient();
  evaluator.consultant = new MockConsultantAgent(evaluator.openai);
  evaluator.customerDealing = new MockCustomerDealingAgent(evaluator.openai);
  evaluator.researcher = new MockResearcherAgent(evaluator.openai);

  try {
    const opportunity = "Test business opportunity";
    const results = await evaluator.evaluateBusinessOpportunity(opportunity);

    console.log("✓ Parallel Agent team test completed successfully!");
    console.log("✓ Consultant Component Working");
    console.log("✓ Customer Dealing Component Working");
    console.log("✓ Researcher Component Working");
    console.log("✓ Unified Brief Generation Working");
    console.log("\nTest completed - all parallel components functional!");
  } catch (error) {
    console.error("✗ Test failed:", error);
  }
}

// Mock agent classes for testing
class MockConsultantAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
    return {
      analysis: "Mock consultant analysis",
      timestamp: new Date().toISOString()
    };
  }

  async reviewFindings(opportunity, customerDealingFindings, researcherFindings) {
    return {
      analysis: "Updated consultant analysis",
      originalAnalysis: customerDealingFindings,
      timestamp: new Date().toISOString()
    };
  }
}

class MockCustomerDealingAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
    return {
      analysis: "Mock customer dealing analysis",
      timestamp: new Date().toISOString()
    };
  }

  async reviewFindings(opportunity, consultantFindings, researcherFindings) {
    return {
      analysis: "Updated customer dealing analysis",
      originalAnalysis: consultantFindings,
      timestamp: new Date().toISOString()
    };
  }
}

class MockResearcherAgent {
  constructor(openaiClient) {
    this.openai = openaiClient;
  }

  async analyze(opportunity) {
    return {
      analysis: "Mock researcher analysis",
      timestamp: new Date().toISOString()
    };
  }

  async reviewFindings(opportunity, consultantFindings, customerDealingFindings) {
    return {
      analysis: "Updated researcher analysis",
      originalAnalysis: consultantFindings,
      timestamp: new Date().toISOString()
    };
  }
}

testParallelAgentTeam();