# IndraARC - Drug Repurposing Intelligence Platform

> Context-first pharmaceutical innovation platform that dynamically designs, simulates, and de-risks drug repurposing pathways aligned to real-world clinical, regulatory, and access realities.

## 🚀 Quick Start

The platform works **immediately** with intelligent mock data - no setup required!

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) and start exploring drug repurposing opportunities.

## 🎯 What Makes IndraARC Different?

**Traditional Approach:** Molecule-first → find disease targets → hope for market fit

**IndraARC Approach:** Context-first → define payer-provider ecosystem → discover optimal repurposing opportunities

## 🏗️ Architecture

### Three-Tier System

1. **Next.js Frontend** (Port 3000)
   - Interactive multi-pane canvas
   - Real-time orchestration visualization
   - What-if simulation engine
   - One-click export (PDF/PPTX)

2. **TypeScript Agents** (Built-in Mock Mode)
   - Master Agent orchestration
   - 5 specialized Worker Agents (Clinical, Regulatory, Access, IP, Manufacturing)
   - Intelligent context-aware mock data

3. **Python Backend** (Optional - Real APIs)
   - FastAPI server (Port 8000)
   - Parallel async workers
   - Connects to 5 free pharmaceutical APIs

## 🔌 Data Modes

### Mode 1: Mock Data (Default)
✅ **Zero setup** - works immediately  
✅ Intelligent mock data based on your context  
✅ Full UI/UX experience  
✅ Perfect for demos and understanding the platform

### Mode 2: Live Pharmaceutical APIs
✅ Real compound data from **PubChem**  
✅ Live clinical trials from **ClinicalTrials.gov**  
✅ FDA approvals from **OpenFDA**  
✅ Research papers from **PubMed**  
✅ Patent data from **USPTO PatentsView**

**All APIs are completely free - no API keys required!**

## 📋 Running with Real APIs

### Step 1: Install Python Dependencies

```bash
cd scripts/backend
pip install -r requirements.txt
```

### Step 2: Start Python Backend

```bash
python fastapi_server.py
```

You'll see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

### Step 3: Enable Real Backend

Open `app/api/orchestrate/route.ts` and change:

```typescript
const usePythonBackend = true; // Change from false to true
```

### Step 4: Run Next.js

```bash
npm run dev
```

The UI will now show "🟢 Live APIs" in the top right!

## 🎨 Features

### Multi-Pane Canvas
- **Molecular Graph Explorer** - Visual drug network with interactions
- **Evidence Cards** - 5 domain analyses (Clinical, Regulatory, Access, IP, Manufacturing)
- **Simulation Outcomes** - Real-time what-if scenarios
- **Micro-Ecosystem Selector** - Context refinement

### Agent Orchestration
- Master Agent distributes work to 5 specialized Workers
- Parallel execution for sub-5-second response times
- Real-time progress visualization
- Comprehensive scoring algorithm

### What-If Simulations
- Toggle regulatory friction levels
- Switch between payer types
- Adjust manufacturing complexity
- See instant impact on opportunity scores

### Export Capabilities
- **5-slide Executive Brief** (PDF)
- **10-page Detailed Dossier** (PDF)
- Formatted for immediate stakeholder sharing

## 🏥 Use Cases

### Payer-Provider Organizations
Find repurposing opportunities that fit your specific patient population, reimbursement structure, and care delivery model.

### Pharmaceutical Companies
De-risk R&D investments by understanding regulatory paths, IP landscapes, and access barriers before committing resources.

### Academic Researchers
Discover high-impact repurposing opportunities aligned to real-world clinical and economic constraints.

## 🛠️ Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4
- **UI Components:** shadcn/ui with custom pharmaceutical theme
- **Backend (Optional):** FastAPI, Python 3.9+, httpx
- **APIs:** PubChem, ClinicalTrials.gov, OpenFDA, PubMed, USPTO
- **Deployment:** Vercel (Frontend), any Python hosting (Backend)

## 📊 Project Structure

```
indra-arc/
├── app/
│   ├── api/orchestrate/route.ts    # API endpoint for agent orchestration
│   ├── page.tsx                    # Main application entry
│   └── layout.tsx                  # Root layout with theme
├── components/
│   ├── context-selector.tsx        # Context-first input interface
│   ├── multi-pane-canvas.tsx       # Main analysis canvas
│   ├── molecular-graph-explorer.tsx
│   ├── evidence-cards.tsx
│   ├── simulation-outcomes.tsx
│   └── micro-ecosystem-selector.tsx
├── lib/
│   ├── agents/                     # TypeScript agents (mock mode)
│   │   ├── master-agent.ts
│   │   └── workers/                # 5 specialized agents
│   └── export/
│       └── export-service.ts       # PDF/PPTX generation
├── scripts/backend/                # Python backend (optional)
│   ├── fastapi_server.py
│   ├── master_orchestrator.py
│   └── workers/                    # 5 Python workers with real APIs
└── SETUP.md                        # Detailed setup guide
```

## 🔧 Configuration

### Environment Variables

No environment variables required for basic operation!

Optional variables for production:

```env
# Python Backend URL (defaults to localhost:8000)
PYTHON_BACKEND_URL=https://your-python-backend.com/orchestrate

# Optional: Enhanced API access
NCBI_API_KEY=your_key_here          # Increases PubMed rate limits
```

## 🐛 Troubleshooting

### Python Backend Won't Connect

1. Verify Python server is running: `python scripts/backend/fastapi_server.py`
2. Check it's on port 8000: Visit `http://localhost:8000/health`
3. Ensure `usePythonBackend = true` in `app/api/orchestrate/route.ts`

### Slow First Query

This is normal! The Python workers are fetching data from 5+ different pharmaceutical APIs in parallel. First query may take 10-15 seconds. Subsequent queries are much faster.

### Mock Data vs Real Data

Look for the status indicator in the top right of the canvas:
- 🟡 **Mock Data** - Using intelligent simulation
- 🟢 **Live APIs** - Connected to real pharmaceutical databases

## 📚 Learn More

- [Detailed Setup Guide](SETUP.md)
- [Python Backend Documentation](scripts/backend/README.md)
- [API Documentation](#) (Coming soon)
- [Architecture Deep Dive](#) (Coming soon)

## 🤝 Contributing

This is a demo platform showcasing context-first drug repurposing. To extend:

1. Add new Worker Agents for additional domains (economics, competitive analysis, etc.)
2. Integrate premium APIs for enhanced data
3. Add machine learning models for predictive scoring
4. Build collaborative features for team workflows

## 📄 License

MIT License - feel free to use this as a foundation for your pharmaceutical innovation platform.

## 🎯 Roadmap

- [ ] Real-time collaboration and shared workspaces
- [ ] Historical tracking of opportunity scores over time
- [ ] Integration with clinical trial databases for enrollment predictions
- [ ] Machine learning-powered opportunity ranking
- [ ] Mobile app for on-the-go insights
- [ ] API for programmatic access

---

Built with ❤️ for pharmaceutical innovators who believe context-first thinking unlocks breakthrough repurposing opportunities.
