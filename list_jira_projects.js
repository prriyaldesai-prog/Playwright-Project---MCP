const https = require('https');

const url = "prriyaljira.atlassian.net";
const path = "/rest/api/3/project";
const email = "prriyaldesai@gmail.com";
const apiToken = "YOUR_API_TOKEN";

const auth = Buffer.from(`${email}:${apiToken}`).toString('base64');

const options = {
    hostname: url,
    port: 443,
    path: path,
    method: 'GET',
    headers: {
        'Accept': 'application/json',
        'Authorization': `Basic ${auth}`
    }
};

const req = https.request(options, (res) => {
    let body = '';
    res.on('data', (d) => {
        body += d;
    });
    res.on('end', () => {
        if (res.statusCode === 200) {
            const projects = JSON.parse(body);
            console.log("Projects found:");
            projects.forEach(p => {
                console.log(`- ${p.name} (Key: ${p.key})`);
            });
        } else {
            console.log(`Failed to list projects. Status code: ${res.statusCode}`);
            console.log(body);
        }
    });
});

req.on('error', (e) => {
    console.error(`Error: ${e.message}`);
});

req.end();
