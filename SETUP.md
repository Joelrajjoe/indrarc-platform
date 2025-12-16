# IndraARC Drug Repurposing Platform - Setup Guide

## Quick Start (Mock Data - No Setup Required)

The app works **out of the box** with intelligent mock data. Just run it and start exploring drug repurposing opportunities!

## Running with Real Python Backend & Live APIs

To connect to real pharmaceutical databases (PubChem, ClinicalTrials.gov, OpenFDA, PubMed, USPTO), follow these steps:

### 1. Install Python Dependencies

```bash
cd scripts/backend
pip install -r requirements.txt
```

Required packages:
- `fastapi` - Web framework for Python backend
- `uvicorn` - ASGI server
- `httpx` - Async HTTP client for API calls
- `python-multipart` - Form data parsing

### 2. Start the Python Backend Server

```bash
# From the scripts/backend directory
python fastapi_server.py
```

The server will start on `http://localhost:8000`

You'll see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

### 3. Enable Python Backend in Next.js

Open `app/api/orchestrate/route.ts` and change:

```typescript
const usePythonBackend = true; // Change from false to true
```

### 4. Run the Next.js App

```bash
npm run dev
```

Visit `http://localhost:3000`

## Free APIs Used (No API Keys Required!)

All these APIs are completely free and require no authentication:

1. **PubChem** - `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound`
   - Compound data, molecular structures, drug properties

2. **ClinicalTrials.gov** - `https://clinicaltrials.gov/api/v2`
   - Clinical trial data, study phases, recruitment status

3. **OpenFDA** - `https://api.fda.gov/drug`
   - FDA drug approvals, adverse events, labels

4. **PubMed** - `https://eutils.ncbi.nlm.nih.gov/entrez/eutils`
   - Research papers, citations, medical literature

5. **USPTO PatentsView** - `https://api.patentsview.org/patents/query`
   - Patent data, inventors, assignees

## Architecture Overview

```
┌─────────────────┐
│   Next.js UI    │  (Port 3000)
│  Multi-Pane     │
│   Canvas        │
└────────┬────────┘
         │
         │ HTTP POST /orchestrate
         │
┌────────▼────────┐
│  FastAPI Python │  (Port 8000)
│  Master Agent   │
└────────┬────────┘
         │
         │ Parallel Async Calls
         │
┌────────┴────────────────────────────┐
│                                     │
│  ┌──────────────┐  ┌─────────────┐ │
│  │   Clinical   │  │ Regulatory  │ │
│  │    Worker    │  │   Worker    │ │
│  └──────┬───────┘  └──────┬──────┘ │
│         │                 │        │
│  ┌──────▼───────┐  ┌──────▼──────┐ │
│  │    Access    │  │     IP      │ │
│  │    Worker    │  │   Worker    │ │
│  └──────┬───────┘  └──────┬──────┘ │
│         │                 │        │
│  ┌──────▼───────────────┐          │
│  │   Manufacturing      │          │
│  │      Worker          │          │
│  └──────────────────────┘          │
│                                     │
│   Each worker calls multiple        │
│   free pharmaceutical APIs          │
└─────────────────────────────────────┘
```

## Environment Variables

No environment variables are required! All APIs used are public and free.

### Optional Variables (Future Enhancement)

If you want to add premium APIs later:

```env
# Optional: For enhanced PubMed access (increases rate limits)
NCBI_API_KEY=your_key_here

# Optional: For AI-powered analysis (Vercel AI SDK)
OPENAI_API_KEY=your_key_here
XAI_API_KEY=your_key_here
```

## Troubleshooting

### Python Backend Won't Start

**Issue:** `ModuleNotFoundError: No module named 'fastapi'`

**Solution:**
```bash
pip install -r scripts/backend/requirements.txt
```

### Connection Refused Error

**Issue:** `Failed to fetch from Python backend`

**Solution:**
1. Ensure Python backend is running on port 8000
2. Check `usePythonBackend = true` in `app/api/orchestrate/route.ts`
3. Verify no firewall blocking localhost:8000

### Slow API Responses

**Issue:** First query takes 10-15 seconds

**Solution:** This is normal! The workers are making multiple API calls in parallel to fetch real data from PubChem, ClinicalTrials.gov, etc. Subsequent queries will be faster.

## Features Available

### With Mock Data (Default)
- ✅ Full UI/UX experience
- ✅ Multi-pane canvas with graphs
- ✅ Agent orchestration visualization
- ✅ What-if simulations
- ✅ Export to PDF/PPTX
- ✅ Intelligent mock data based on context

### With Python Backend (Real APIs)
- ✅ Everything above, PLUS:
- ✅ Real compound data from PubChem
- ✅ Live clinical trial information
- ✅ Actual FDA approval timelines
- ✅ Current patent status from USPTO
- ✅ Recent research papers from PubMed
- ✅ Manufacturing feasibility scores

## Performance Tips

1. **Parallel Processing:** All 5 worker agents run simultaneously
2. **Caching:** Consider adding Redis for repeated queries
3. **Rate Limiting:** Free APIs have limits - add delays if needed
4. **Batch Processing:** Queue multiple queries for off-peak processing

## Next Steps

1. Start with mock data to understand the platform
2. When ready, spin up Python backend for real data
3. Test with different disease areas and geographies
4. Export reports for stakeholder review
5. Customize agent logic for your specific use cases

## Support

For issues or questions:
- Check the debug logs in v0 preview
- Review API documentation for each free service
- Ensure all Python dependencies are installed
- Verify backend server is running on port 8000
```

```tsx file="" isHidden
