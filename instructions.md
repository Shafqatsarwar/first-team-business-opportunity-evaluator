#build command
 ** Create an agent team to evaluate a business opportunity from three angles:
- Market researcher: size the opportunity and identify trends
- Competitive analyst: map existing players and their weaknesses
- Financial analyst: estimate costs, revenue potential, and breakeven
Have them share findings with each other before producing a unified brief.**
## What Happens (Watch Carefully)
Claude creates the team. You will see a team lead (your main session) and three teammates spawn. Each teammate gets its own context window.

Tasks appear. Press Ctrl+T to view the shared task list. You will see tasks assigned to each teammate.

Teammates work independently. Each teammate reads files, analyzes data, and builds findings -- all in its own isolated context. No context pollution between them.

Navigate between teammates. Use Shift+Up and Shift+Down to switch your view between the lead and each teammate. Watch them work in real time.

Teammates message each other. This is the key difference from subagents. The market researcher might message the financial analyst: "I found the total addressable market is $2.4B with 12% annual growth -- factor that into your revenue projections." The financial analyst incorporates this directly, without routing through the lead.

Lead synthesizes. Once all three teammates finish, the lead reads their findings, resolves conflicting assumptions, and produces a combined brief.

Try it now. Run the prompt above and observe each step. Even without real market data in your project folder, the team will demonstrate the coordination pattern using its own knowledge.

Peek Under the Hood
While the team works, explore the files Claude creates behind the scenes. Open a separate terminal (not your Claude session) and inspect:

## Test:

Team config -- who is on the team:
 ** cat ~/.claude/teams/*/config.json | python3 -m json.tool | head -30**

 You will see a members array where each teammate has a name, agentType, and model:

{
  "name": "opportunity-evaluation",
  "members": [
    {
      "name": "team-lead",
      "agentType": "team-lead",
      "model": "claude-opus-4-6"
    },
    {
      "name": "market-researcher",
      "agentType": "general-purpose",
      "model": "claude-sonnet-4-5-20250929"
    }
  ]
}

Task files -- what work exists:

cat ~/.claude/tasks/*/1.json | python3 -m json.tool

Each task is a JSON file with dependency tracking:

{
  "id": "1",
  "subject": "Research market size and growth trends for target region",
  "description": "Focus on Southeast Asian market for consumer fintech...",
  "owner": "market-researcher",
  "status": "in_progress",
  "blocks": ["3"],
  "blockedBy": []
}

The blocks and blockedBy fields form a dependency graph. A task with unresolved blockedBy entries cannot be claimed until those dependencies complete. When a blocking task completes, dependent tasks unblock automatically.