"""
Manufacturing Worker Agent
Analyzes manufacturing feasibility and supply chain
"""
import asyncio
from typing import Dict, Any


class ManufacturingWorker:
    """
    Manufacturing Agent - Supply chain and COGS analysis
    
    Note: Manufacturing APIs are typically proprietary
    This worker uses heuristic models and public data
    """
    
    async def analyze(self, context: Dict[str, str]) -> Dict[str, Any]:
        """Analyze manufacturing and supply chain feasibility"""
        print(f"[Manufacturing Worker] Analyzing: {context}")
        
        disease = context.get("disease", "").lower()
        geography = context.get("geography", "").lower()
        payer = context.get("payer", "").lower()
        
        # Simulate analysis
        await asyncio.sleep(0.4)
        
        score = self._calculate_manufacturing_score(disease, geography, payer)
        risk = self._assess_risk(score)
        
        return {
            "id": "manufacturing",
            "title": "Manufacturing & Supply",
            "score": score,
            "risk": risk,
            "confidence": 0.87,
            "summary": self._generate_summary(risk, geography),
            "details": {
                "capacity": "Adequate existing CMO capacity" if score > 0.7 else "New capacity required",
                "supply": "Stable API supply chain",
                "cogsProfile": "Favorable" if score > 0.7 else "Moderate",
                "estimatedCOGS": self._estimate_cogs(disease)
            }
        }
    
    def _calculate_manufacturing_score(self, disease: str, geography: str, payer: str) -> float:
        """Calculate manufacturing feasibility score"""
        base_score = 0.72
        
        # Rural distribution can be challenging
        if "rural" in geography:
            base_score -= 0.08
        
        # Public payers need lower COGS
        if payer == "public":
            base_score += 0.05
        
        # Oral formulations easier than biologics
        oral_diseases = ["diabetes", "hypertension"]
        if disease in oral_diseases:
            base_score += 0.06
        
        return min(max(base_score, 0), 1.0)
    
    def _assess_risk(self, score: float) -> str:
        """Assess manufacturing risk"""
        if score > 0.75:
            return "Low"
        elif score > 0.6:
            return "Medium"
        return "High"
    
    def _estimate_cogs(self, disease: str) -> str:
        """Estimate cost of goods sold"""
        expensive_diseases = ["alzheimers", "obesity"]
        if disease in expensive_diseases:
            return "$15-30 per unit"
        return "$5-15 per unit"
    
    def _generate_summary(self, risk: str, geography: str) -> str:
        """Generate manufacturing summary"""
        if risk == "Low":
            return "Established manufacturing infrastructure with adequate CMO capacity. Supply chain stable and cost-effective for target market."
        elif risk == "Medium":
            return f"Manufacturing feasible with moderate investment. Supply chain optimization needed for {geography} distribution."
        return "Significant manufacturing challenges. New capacity, tech transfer, or formulation development required."
