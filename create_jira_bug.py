import urllib.request
import urllib.parse
import base64
import json

url = "https://prriyaljira.atlassian.net/rest/api/3/issue"
email = "prriyaldesai@gmail.com"
api_token = "YOUR_API_TOKEN"

auth_string = f"{email}:{api_token}"
auth_base64 = base64.b64encode(auth_string.encode()).decode()

headers = {
    "Accept": "application/json",
    "Content-Type": "application/json",
    "Authorization": f"Basic {auth_base64}"
}

payload = {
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
                            "text": "During execution of TC-005 (Rapid Toggle), a potential state desync was identified during high-speed interactions with the checkboxes feature."
                        }
                    ]
                }
            ]
        },
        "issuetype": {
            "name": "Bug"
        }
    }
}

data = json.dumps(payload).encode('utf-8')
req = urllib.request.Request(url, data=data, headers=headers, method='POST')

try:
    with urllib.request.urlopen(req) as response:
        res_data = response.read().decode('utf-8')
        print(f"Jira issue created successfully: {json.loads(res_data)['key']}")
except urllib.error.HTTPError as e:
    print(f"Failed to create Jira issue. Status code: {e.code}")
    print(e.read().decode('utf-8'))
except Exception as e:
    print(f"Error: {e}")
