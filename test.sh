read -s "OPENAI_API_KEY?京东云 API Key: "
echo
export OPENAI_API_KEY

read "MODEL_ID?控制台显示的模型调用值: "
export MODEL_ID

REQUEST_BODY=$(node -e '
process.stdout.write(JSON.stringify({
  model: process.env.MODEL_ID,
  messages: [
    {
      role: "user",
      content: "Reply with exactly: OK"
    }
  ],
  max_tokens: 8,
  stream: false
}));
')

HTTP_CODE=$(curl -sS \
  -o /tmp/dtp-jdcloud-model-check.json \
  -w '%{http_code}' \
  -X POST \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d "$REQUEST_BODY" \
  "https://modelservice.jdcloud.com/v1/chat/completions")

echo "HTTP $HTTP_CODE"

node -e '
const fs = require("node:fs");
const result = JSON.parse(
  fs.readFileSync("/tmp/dtp-jdcloud-model-check.json", "utf8")
);
console.log({
  id: result.id,
  model: result.model,
  content: result.choices?.[0]?.message?.content,
  cause: result.error?.cause,
  error: result.error?.message
});
'

unset OPENAI_API_KEY MODEL_ID REQUEST_BODY