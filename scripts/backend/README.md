# IndraARC Python Backend - Real Pharmaceutical API Integration

This Python backend integrates with **free pharmaceutical APIs** to provide real-time drug repurposing analysis.

## 🔌 Integrated Free APIs

### Clinical Agent
- **PubChem API** - Molecular compound data
- **ClinicalTrials.gov API** - Active clinical trials database
- **PubMed Central API** - Research paper count and citations

### Regulatory Agent
- **OpenFDA API** - Drug approvals, adverse events, labeling
- **FDA Orange Book** - Patent and exclusivity data

### Access Agent
- Heuristic models based on disease/payer dynamics
- Medicare coverage analysis

### IP Agent
- **USPTO PatentsView API** - US patent landscape
- Freedom-to-operate analysis

### Manufacturing Agent
- Supply chain heuristics
- COGS estimation models

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd scripts/backend
pip install -r requirements.txt
```

### 2. Run FastAPI Server

```bash
python fastapi_server.py
```

Server starts on `http://localhost:8000`

### 3. Test the API

Visit `http://localhost:8000/docs` for interactive API documentation.

Or test via curl:

```bash
curl -X POST http://localhost:8000/orchestrate \
  -H "Content-Type: application/json" \
  -d '{
    "disease": "diabetes",
    "geography": "rural midwest",
    "payer": "public"
  }'
```

### 4. Connect to Next.js Frontend

In your `.env.local`:

```
PYTHON_BACKEND_URL=http://localhost:8000/orchestrate
```

Then in `app/api/orchestrate/route.ts`, set:

```typescript
const usePythonBackend = true
```

## 📊 API Response Example

```json
{
  "molecules": ["Metformin", "Glipizide", "Sitagliptin"],
  "evidenceCards": [
    {
      "id": "clinical",
      "title": "Clinical Evidence",
      "score": 0.85,
      "risk": "Low",
      "confidence": 0.92,
      "summary": "Strong clinical evidence with 47 active trials...",
      "details": {
        "totalTrials": 47,
        "activeTrials": 12,
        "researchPapers": 15420
      }
    }
  ],
  "simulation": {
    "opportunityScore": 0.78,
    "recommendation": "GO",
    "timeToMarket": "18-24 months"
  }
}
```

## 🔑 No API Keys Required

All integrated APIs are **completely free** with no authentication required:

- ✅ PubChem - No key needed
- ✅ ClinicalTrials.gov - No key needed
- ✅ PubMed - No key needed
- ✅ OpenFDA - No key needed
- ✅ USPTO PatentsView - No key needed

## 🏗️ Architecture

```
Next.js Frontend (Port 3000)
    ↓
API Route (/api/orchestrate)
    ↓
FastAPI Backend (Port 8000)
    ├── Master Orchestrator
    ├── Clinical Worker → [PubChem, ClinicalTrials.gov, PubMed]
    ├── Regulatory Worker → [OpenFDA, FDA]
    ├── Access Worker → [Heuristic Models]
    ├── IP Worker → [USPTO PatentsView]
    └── Manufacturing Worker → [Heuristic Models]
```

## 🧪 Development vs Production

**Development Mode** (default):
- Frontend falls back to TypeScript agents
- No Python backend required
- Faster iteration

**Production Mode**:
- Set `usePythonBackend = true` in API route
- Python backend must be running
- Real pharmaceutical data from APIs

## 📦 Deployment

### Deploy Python Backend to Vercel (Serverless Functions)

1. Create `api/orchestrate.py` in your project root
2. Use Vercel's Python runtime
3. Deploy with `vercel --prod`

### Alternative: Deploy to Railway/Render

1. Push backend to separate repo
2. Deploy as standalone FastAPI service
3. Set `PYTHON_BACKEND_URL` environment variable

## 🔬 Testing Individual Agents

```bash
# Test Clinical Agent
python -c "
import asyncio
from workers.clinical_worker import ClinicalWorker
worker = ClinicalWorker()
result = asyncio.run(worker.analyze({'disease': 'diabetes', 'geography': 'usa', 'payer': 'public'}))
print(result)
"
```

## 📝 Rate Limits

Free APIs have rate limits:
- **PubChem**: 5 requests/second
- **ClinicalTrials.gov**: No documented limit
- **OpenFDA**: 240 requests/minute (1000/hour)
- **USPTO**: 45 requests/minute

The backend implements appropriate delays and error handling.

## 🚧 Future Enhancements

- [ ] Add caching layer (Redis) for API responses
- [ ] Implement background jobs with Celery
- [ ] Add WebSocket support for real-time agent updates
- [ ] Integrate additional free APIs (EMA, WHO)
- [ ] Add AI-powered summarization with local LLM
