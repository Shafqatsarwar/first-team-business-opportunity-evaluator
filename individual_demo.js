const IndividualAgents = require('./individual_agents');
require('dotenv').config();

async function main() {
  console.log("Individual Agent Interaction Demo\n");

  const agents = new IndividualAgents();

  // Example: Talk to the researcher agent specifically about market analysis
  const opportunity = "AI-powered virtual fitness coaching platform";
  const query = "Analyze the market size and growth trends for this opportunity, and provide specific data points about target demographics";

  console.log(`Asking the Researcher Agent about: "${query}"\n`);
  const researcherResponse = await agents.talkToResearcher(query, opportunity);
  console.log(`${researcherResponse.agent} Response:`);
  console.log(researcherResponse.response);
  console.log("\n" + "=".repeat(80) + "\n");

  // Example: Talk to the market researcher about a specific aspect
  const marketQuery = "What are the main customer segments for this fitness platform and their characteristics?";
  console.log(`Asking the Market Research Agent about: "${marketQuery}"\n`);
  const marketResponse = await agents.talkToMarketResearcher(marketQuery, opportunity);
  console.log(`${marketResponse.agent} Response:`);
  console.log(marketResponse.response);
  console.log("\n" + "=".repeat(80) + "\n");

  // Example: Talk to the consultant about strategy
  const consultantQuery = "What strategic positioning would you recommend for differentiation in this market?";
  console.log(`Asking the Consultant Agent about: "${consultantQuery}"\n`);
  const consultantResponse = await agents.talkToConsultant(consultantQuery, opportunity);
  console.log(`${consultantResponse.agent} Response:`);
  console.log(consultantResponse.response);
  console.log("\n" + "=".repeat(80) + "\n");

  // Example: Talk to the customer dealing agent about acquisition
  const customerQuery = "What customer acquisition strategies would work best for this platform?";
  console.log(`Asking the Customer Dealing Agent about: "${customerQuery}"\n`);
  const customerResponse = await agents.talkToCustomerDealing(customerQuery, opportunity);
  console.log(`${customerResponse.agent} Response:`);
  console.log(customerResponse.response);
}

main();