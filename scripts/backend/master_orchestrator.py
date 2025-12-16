"""
Master Orchestrator - Python Backend
Coordinates Worker Agents to query real pharmaceutical APIs
"""
import asyncio
import json
from typing import Dict, Any, List
from datetime import datetime

# Import worker agents
from workers.clinical_worker import ClinicalWorker
from workers.regulatory_worker import RegulatoryWorker
from workers.access_worker import AccessWorker
from workers.ip_worker import IPWorker
from workers.manufacturing_worker import ManufacturingWorker


class MasterOrchestrator:
    """
    Master Agent that orchestrates parallel execution of Worker Agents
    Each worker queries real pharmaceutical APIs
    """
    
    def __init__(self):
        self.clinical = ClinicalWorker()
        self.regulatory = RegulatoryWorker()
        self.access = AccessWorker()
        self.ip = IPWorker()
        self.manufacturing = ManufacturingWorker()
    
    async def orchestrate(self, context: Dict[str, str]) -> Dict[str, Any]:
        """
        Execute all Worker Agents in parallel
        
        Args:
            context: {disease, geography, payer}
        
        Returns:
            Complete orchestration results with molecules, evidence, simulation
        """
        print(f"[Python Backend] Master Orchestrator: Starting for {context}")
        
        agent_logs = []
        
        # Track agent execution
        def log_agent(agent: str, status: str):
            agent_logs.append({
                "agent": agent,
                "status": status,
                "timestamp": int(datetime.now().timestamp() * 1000)
            })
        
        # Start all agents
        for agent_name in ["Clinical", "Regulatory", "Access", "IP", "Manufacturing"]:
            log_agent(f"{agent_name} Agent", "running")
        
        # Execute Worker Agents in parallel (async)
        results = await asyncio.gather(
            self.clinical.analyze(context),
            self.regulatory.analyze(context),
            self.access.analyze(context),
            self.ip.analyze(context),
            self.manufacturing.analyze(context),
            return_exceptions=True
        )
        
        # Unpack results
        clinical_result, regulatory_result, access_result, ip_result, manufacturing_result = results
        
        # Mark agents complete
        for agent_name in ["Clinical", "Regulatory", "Access", "IP", "Manufacturing"]:
            log_agent(f"{agent_name} Agent", "complete")
        
        # Aggregate evidence cards
        evidence_cards = [
            clinical_result,
            regulatory_result,
            access_result,
            ip_result,
            manufacturing_result
        ]
        
        # Calculate opportunity score
        opportunity_score = self._calculate_opportunity_score(evidence_cards)
        
        # Identify molecules from clinical data
        molecules = clinical_result.get("molecules", ["Candidate A", "Candidate B"])
        
        # Generate simulation
        simulation = self._generate_simulation(evidence_cards, opportunity_score)
        
        print(f"[Python Backend] Orchestration complete. Score: {opportunity_score}")
        
        return {
            "molecules": molecules,
            "evidenceCards": evidence_cards,
            "simulation": simulation,
            "agentLogs": agent_logs
        }
    
    def _calculate_opportunity_score(self, cards: List[Dict]) -> float:
        """Calculate weighted average of agent scores"""
        total_score = sum(card.get("score", 0) for card in cards)
        total_confidence = sum(card.get("confidence", 0) for card in cards)
        return (total_score + total_confidence) / (2 * len(cards))
    
    def _generate_simulation(self, cards: List[Dict], opp_score: float) -> Dict[str, Any]:
        """Generate simulation outcomes based on agent results"""
        risks = [card.get("risk", "Medium") for card in cards]
        high_risk_count = risks.count("High")
        medium_risk_count = risks.count("Medium")
        
        # Determine recommendation
        if opp_score > 0.75 and high_risk_count == 0:
            recommendation = "GO"
        elif opp_score < 0.5 or high_risk_count > 1:
            recommendation = "NO-GO"
        else:
            recommendation = "CONSIDER"
        
        return {
            "opportunityScore": opp_score,
            "riskLevel": "High" if high_risk_count > 0 else ("Medium" if medium_risk_count > 0 else "Low"),
            "recommendation": recommendation,
            "timeToMarket": "18-24 months",
            "estimatedROI": f"{opp_score * 5:.1f}x"
        }


async def main(context: Dict[str, str]):
    """Main entry point for CLI testing"""
    orchestrator = MasterOrchestrator()
    results = await orchestrator.orchestrate(context)
    print(json.dumps(results, indent=2))


if __name__ == "__main__":
    # Test context
    test_context = {
        "disease": "diabetes",
        "geography": "rural midwest",
        "payer": "public"
    }
    asyncio.run(main(test_context))
