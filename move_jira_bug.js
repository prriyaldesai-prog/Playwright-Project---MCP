const https = require('https');

const url = "prriyaljira.atlassian.net";
const email = "prriyaldesai@gmail.com";
const apiToken = "YOUR_API_TOKEN";
const auth = Buffer.from(`${email}:${apiToken}`).toString('base64');

async function createNewIssue() {
    const data = JSON.stringify({
        "fields": {
            "project": {
                "key": "PWMCP"
            },
            "summary": "Bug: Rapid Toggle of Checkboxes on the-internet.herokuapp.com/checkboxes (Moved)",
            "description": {
                "type": "doc",
                "version": 1,
                "content": [
                    {
                        "type": "paragraph",
                        "content": [
                            {
                                "type": "text",
                                "text": "This issue was moved from KAN-6 (Jira-QA). During execution of TC-005 (Rapid Toggle), a potential state desync was identified during high-speed interactions."
                            }
                        ]
                    }
                ]
            },
            "issuetype": {
                "name": "Bug"
            }
        }
    });

    return new Promise((resolve, reject) => {
        const options = {
            hostname: url,
            port: 443,
            path: "/rest/api/3/issue",
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Basic ${auth}`,
                'Content-Length': data.length
            }
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', (d) => body += d);
            res.on('end', () => {
                if (res.statusCode === 201) {
                    resolve(JSON.parse(body).key);
                } else {
                    reject(`Failed to create. Code: ${res.statusCode}, Body: ${body}`);
                }
            });
        });
        req.on('error', (e) => reject(`Error: ${e.message}`));
        req.write(data);
        req.end();
    });
}

async function deleteOldIssue(key) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: url,
            port: 443,
            path: `/rest/api/3/issue/${key}`,
            method: 'DELETE',
            headers: {
                'Authorization': `Basic ${auth}`
            }
        };

        const req = https.request(options, (res) => {
            if (res.statusCode === 204) {
                resolve();
            } else {
                reject(`Failed to delete. Code: ${res.statusCode}`);
            }
        });
        req.on('error', (e) => reject(`Error: ${e.message}`));
        req.end();
    });
}

async function moveBug() {
    try {
        console.log("Creating new issue in PWMCP...");
        const newKey = await createNewIssue();
        console.log(`New issue created: ${newKey}`);

        console.log("Deleting old issue KAN-6...");
        await deleteOldIssue('KAN-6');
        console.log("Old issue KAN-6 deleted.");
        
        console.log(`MOVE SUCCESSFUL from KAN-6 to ${newKey}`);
    } catch (err) {
        console.error(err);
    }
}

moveBug();
