# Best BTC Price — Backend

Small Node.js API that normalizes BTC sell prices from two public sources and returns the best (highest) price.

## Endpoints
- `GET /api/health` → `{ "status": "ok" }`
- `GET /api/exchanges?currency=GBP` → list of normalized prices
- `GET /api/best?currency=GBP` → single object with highest sell price

Supported currencies: `GBP | EUR | USD` (default: `GBP`)

### Upstreams
- Blockchain: `https://blockchain.info/ticker` → uses `sell`
- EXMO: `https://api.exmo.com/v1.1/ticker` → uses `sell_price` of `BTC_<CURRENCY>`

### Timeouts
Each upstream request has a per-request timeout (`REQUEST_TIMEOUT_MS`, default 3000ms).  
If **both** fail: `502 { "error": "UPSTREAM_UNAVAILABLE" }`.  
If **one** succeeds: return what we have.

## Run
```bash
cp .env.example .env
npm i
npm run dev   # or: npm start
