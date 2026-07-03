import urllib.request
import json

# Create Session
session_url = "http://127.0.0.1:8000/apps/app/users/user123/sessions"
req = urllib.request.Request(
    session_url,
    data=json.dumps({"state": {}}).encode(),
    headers={"Content-Type": "application/json"}
)
res = urllib.request.urlopen(req)
session_data = json.loads(res.read().decode())
session_id = session_data["id"]
print("Created Session ID:", session_id)

# Run SSE Chat
chat_url = "http://127.0.0.1:8000/run_sse"
chat_payload = {
    "appName": "app",
    "userId": "user123",
    "sessionId": session_id,
    "newMessage": {
        "role": "user",
        "parts": [{"text": "Redeem code WELCOME50 for user user123"}]
    },
    "streaming": True
}
req = urllib.request.Request(
    chat_url,
    data=json.dumps(chat_payload).encode(),
    headers={"Content-Type": "application/json"}
)

try:
    with urllib.request.urlopen(req) as stream:
        for line in stream:
            line_str = line.decode().strip()
            if line_str.startswith("data: "):
                data_json = line_str[6:]
                if data_json == "[DONE]":
                    print("[DONE]")
                    continue
                try:
                    event = json.loads(data_json)
                    print("\n--- EVENT ---")
                    print("Keys:", list(event.keys()))
                    if "content" in event and event["content"]:
                        content = event["content"]
                        print("  content.role:", content.get("role"))
                        if "parts" in content and content["parts"]:
                            for p in content["parts"]:
                                if "text" in p:
                                    print("  part text:", repr(p["text"]))
                                if "functionCall" in p:
                                    print("  part functionCall:", p["functionCall"])
                                if "functionResponse" in p:
                                    print("  part functionResponse:", p["functionResponse"])
                    if "actions" in event and event["actions"]:
                        actions = event["actions"]
                        print("  actions keys:", list(actions.keys()))
                        if "toolCall" in actions:
                            print("  actions.toolCall:", actions["toolCall"])
                        if "toolResponse" in actions:
                            print("  actions.toolResponse:", actions["toolResponse"])
                except Exception as e:
                    print("Parse error:", e, "Line:", line_str[:100])
except Exception as e:
    print("SSE Error:", e)
