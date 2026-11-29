# Ask AI worker

網站右下角 Ask AI 的後端：Cloudflare Worker + Workers AI（開源模型，預設 `@cf/meta/llama-3.3-70b-instruct-fp8-fast`）。
資料夾以底線開頭，Jekyll 不會把它發布成網站檔案。

- 回答依據：`src/profile.js`（整理自網站各頁）。網站內容更新時要一起改，再重新部署。
- 防護：只接受 `ALLOWED_ORIGINS` 的網站呼叫、每個 IP 每分鐘 10 則、訊息與輪數有上限、不保存對話。
- 失敗（逾時、限流、模型故障）時，網站自動改用 `assets/js/main.js` 內建的固定答案。
- 換模型：改 `wrangler.jsonc` 的 `MODEL`（`npx wrangler ai models` 看可用模型）。

```sh
node _ask_ai/test.mjs                       # 不連網路的單元測試
cd _ask_ai && npx --yes wrangler@4 deploy   # 部署到 https://ask-poyen.pwa-deploy.workers.dev/
```

免費額度：Workers AI 每天 10,000 neurons，與同一個 Cloudflare 帳號的其他服務（例如 PackSmart 的 Packmon）共用。
