"""
FastAPI Server - Production-ready REST API for pharmaceutical analysis
Run with: python scripts/backend/fastapi_server.py
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any
import uvicorn

from master_orchestrator import MasterOrchestrator


app = FastAPI(
    title="IndraARC Drug Repurposing API",
    description="Python backend for pharmaceutical agent orchestration",
    version="1.0.0"
)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://*.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ContextRequest(BaseModel):
    """Request model for orchestration"""
    disease: str
    geography: str
    payer: str
    nlQuery: str = ""


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "IndraARC Drug Repurposing API",
        "version": "1.0.0"
    }


@app.post("/orchestrate")
async def orchestrate(context: ContextRequest) -> Dict[str, Any]:
    """
    Main orchestration endpoint
    Executes all Worker Agents in parallel and returns results
    """
    try:
        orchestrator = MasterOrchestrator()
        results = await orchestrator.orchestrate(context.dict())
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/agents")
async def list_agents():
    """List available Worker Agents"""
    return {
        "agents": [
            "Clinical Agent - PubChem, ClinicalTrials.gov, PubMed",
            "Regulatory Agent - OpenFDA, FDA Orange Book",
            "Access Agent - Payer dynamics, reimbursement analysis",
            "IP Agent - USPTO PatentsView, patent landscape",
            "Manufacturing Agent - Supply chain, COGS analysis"
        ]
    }


if __name__ == "__main__":
    print("\n🚀 Starting IndraARC Python Backend Server")
    print("📡 API Documentation: http://localhost:8000/docs")
    print("🏥 Pharmaceutical APIs integrated: PubChem, ClinicalTrials.gov, OpenFDA, USPTO\n")
    
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        log_level="info"
    )
