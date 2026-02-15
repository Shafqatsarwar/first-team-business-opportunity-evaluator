const BusinessOpportunityEvaluator = require('./team-orchestrator');
require('dotenv').config();

async function main() {
  // Example business opportunity to evaluate
  const opportunity = "AI-powered virtual fitness coaching platform";

  console.log(`Evaluating business opportunity: ${opportunity}\n`);

  const evaluator = new BusinessOpportunityEvaluator();

  try {
    const results = await evaluator.evaluateOpportunity(opportunity);

    console.log("=== BUSINESS OPPORTUNITY EVALUATION RESULTS ===\n");

    console.log("UNIFIED EXECUTIVE BRIEF:");
    console.log(results.unifiedBrief);
    console.log("\n" + "=".repeat(60));

    console.log("\nDETAILED ANALYSES:");
    console.log("\n--- MARKET RESEARCH ---");
    console.log(results.marketResearch.analysis);

    console.log("\n--- COMPETITIVE ANALYSIS ---");
    console.log(results.competitiveAnalysis.analysis);

    console.log("\n--- FINANCIAL ANALYSIS ---");
    console.log(results.financialAnalysis.analysis);

  } catch (error) {
    console.error("Error evaluating opportunity:", error);
  }
}

main();