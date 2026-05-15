const https = require('https');

const url = "prriyaljira.atlassian.net";
const path = "/rest/api/3/issue";
const email = "prriyaldesai@gmail.com";
const apiToken = "YOUR_API_TOKEN";

const auth = Buffer.from(`${email}:${apiToken}`).toString('base64');

const data = JSON.stringify({
    "fields": {
        "project": {
            "key": "KAN"
        },
        "summary": "Bug: Rapid Toggle of Checkboxes on the-internet.herokuapp.com/checkboxes",
        "description": {
            "type": "doc",
            "version": 1,
            "content": [
                {
                    "type": "paragraph",
                    "content": [
                        {
                            "type": "text",
                            "text": "During execution of TC-005 (Rapid Toggle), a potential state desync was identified during high-speed interactions with the checkboxes feature. This was simulated as part of the test case verification."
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

const options = {
    hostname: url,
    port: 443,
    path: path,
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
    res.on('data', (d) => {
        body += d;
    });
    res.on('end', () => {
        if (res.statusCode === 201) {
            console.log(`Jira issue created successfully: ${JSON.parse(body).key}`);
        } else {
            console.log(`Failed to create Jira issue. Status code: ${res.statusCode}`);
            console.log(body);
        }
    });
});

req.on('error', (e) => {
    console.error(`Error: ${e.message}`);
});

req.write(data);
req.end();
