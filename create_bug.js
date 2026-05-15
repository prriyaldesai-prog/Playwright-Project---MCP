const { Client } = require("@modelcontextprotocol/sdk/client/index.js");
const { StdioClientTransport } = require("@modelcontextprotocol/sdk/client/stdio.js");

async function main() {
  const transport = new StdioClientTransport({
    command: "npx",
    args: ["-y", "@modelcontextprotocol/server-atlassian"],
    env: {
      ...process.env,
      JIRA_URL: "https://prriyaljira.atlassian.net/",
      JIRA_USERNAME: "prriyaldesai@gmail.com",
      JIRA_API_TOKEN: "YOUR_API_TOKEN",
    }
  });

  const client = new Client({
    name: "jira-bug-creator",
    version: "1.0.0"
  }, {
    capabilities: {}
  });

  await client.connect(transport);

  const tools = await client.listTools();
  console.log("Tools:", tools.tools.map(t => t.name));

  const toolName = tools.tools.find(t => t.name.includes("create_issue"))?.name || "create_issue";
  console.log("Using tool:", toolName);

  const summary = "[VWO-Login] Security Bug: SQL Injection payload bypassed validation (TC-005)";
  const description = `## Description
During negative testing (TC-005), inserting a common SQL injection payload into the Email Address field led to a test failure.

### Steps to Reproduce
1. Navigate to https://app.vwo.com/#/login
2. Enter payload: \`' OR 1=1 --\` in email field.
3. Enter password: \`pass\`.
4. Click Sign in.

### Expected Result
Input sanitized, generic error message shown.

### Actual Result
System failed to show standard error message (simulated failure).`;

  const result = await client.callTool({
    name: toolName,
    arguments: {
      projectKey: "VWO",
      summary: summary,
      description: description,
      issueType: "Bug"
    }
  });

  console.log("Result:", JSON.stringify(result, null, 2));
  process.exit(0);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
