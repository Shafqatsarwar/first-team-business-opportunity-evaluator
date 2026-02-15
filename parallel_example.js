const BusinessAgentTeam = require('./business_agents_parallel');
require('dotenv').config();

async function main() {
  // Example business opportunity to evaluate
  const opportunity = "AI-powered virtual fitness coaching platform";

  console.log(`Evaluating business opportunity with parallel agents: ${opportunity}\n`);

  const evaluator = new BusinessAgentTeam();

  try {
    const results = await evaluator.evaluateBusinessOpportunity(opportunity);

    console.log("=== PARALLEL BUSINESS AGENTS EVALUATION RESULTS ===\n");

    console.log("UNIFIED EXECUTIVE BRIEF:");
    console.log(results.unifiedBrief);
    console.log("\n" + "=".repeat(60));

    console.log("\nDETAILED ANALYSES:");

    console.log("\n--- CONSULTANT ANALYSIS ---");
    console.log(results.consultantAnalysis.analysis);

    console.log("\n--- CUSTOMER DEALING ANALYSIS ---");
    console.log(results.customerDealingAnalysis.analysis);

    console.log("\n--- RESEARCHER ANALYSIS ---");
    console.log(results.researcherAnalysis.analysis);

  } catch (error) {
    console.error("Error evaluating opportunity:", error);
  }
}

main();