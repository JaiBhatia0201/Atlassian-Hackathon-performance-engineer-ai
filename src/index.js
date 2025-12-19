import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

// Logic to calculate performance metrics
resolver.define('getIssueStatusHistory', async ({ context }) => {
  const issueKey = context.extension.issue.key;
  const response = await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}/changelog`);
  const data = await response.json();

  const sortedChanges = data.values
    .flatMap(history => history.items
      .filter(item => item.field === 'status')
      .map(item => ({
        created: new Date(history.created).getTime(),
        from: item.fromString,
        to: item.toString
      }))
    )
    .sort((a, b) => a.created - b.created);

  let yellowFlags = 0;
  let redFlags = 0;

  const processedHistory = sortedChanges.map((change, index) => {
    const nextChange = sortedChanges[index + 1];
    const endTime = nextChange ? nextChange.created : Date.now();
    const durationHours = ((endTime - change.created) / (1000 * 60 * 60)).toFixed(2);

    let statusColor = "#00ff41"; // Green
    let isDRS = false;

    // DRS: Completed status change in under 1 hour
    if (parseFloat(durationHours) < 1.0) isDRS = true;

    // Red Flag: Stuck for > 24h
    if (parseFloat(durationHours) > 24) {
      statusColor = "#ff4b4b";
      redFlags++;
    }
    // Yellow Flag: Spun Out (moved backward to 'To Do')
    else if (change.to === 'To Do' && change.from !== 'To Do') {
      statusColor = "#ffcc00";
      yellowFlags++;
    }

    return { ...change, durationHours, statusColor, isDRS };
  });

  const performanceScore = Math.max(0, 100 - (redFlags * 20) - (yellowFlags * 10));

  return {
    statusHistory: processedHistory,
    performanceScore,
    raceAdvice: performanceScore > 80 ? "Pace is elite. Maintain aerodynamics." : "Box now for strategy adjustment!"
  };
});

// AUTOMATED RADIO TRIGGER: Posts a comment when an issue is updated
export async function autoRadioTrigger(event) {
  const issueKey = event.issue.key;
  const commentBody = "📻 RADIO FROM PIT WALL: Telemetry update received. We are monitoring your lap velocity.";

  await api.asApp().requestJira(
    route`/rest/api/3/issue/${issueKey}/comment`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        body: {
          type: "doc", version: 1,
          content: [{ type: "paragraph", content: [{ type: "text", text: commentBody }] }]
        }
      })
    }
  );
}

export const handler = resolver.getDefinitions();