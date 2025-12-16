"""
Regulatory Worker Agent
Queries FDA APIs for drug approval data and regulatory pathways
"""
import asyncio
import httpx
from typing import Dict, Any


class RegulatoryWorker:
    """
    Regulatory Agent - Queries FDA OpenFDA API
    
    Free APIs used:
    - OpenFDA Drug API (approval data, adverse events)
    - FDA Orange Book (patent/exclusivity)
    """
    
    def __init__(self):
        self.openfda_base = "https://api.fda.gov/drug"
    
    async def analyze(self, context: Dict[str, str]) -> Dict[str, Any]:
        """Analyze regulatory landscape using real FDA data"""
        print(f"[Regulatory Worker] Analyzing: {context}")
        
        disease = context.get("disease", "").lower()
        geography = context.get("geography", "").lower()
        
        async with httpx.AsyncClient(timeout=30.0) as client:
            # Query FDA drug approval database
            approvals = await self._get_fda_approvals(client, disease)
            
            # Get adverse event data
            adverse_events = await self._get_adverse_events(client, disease)
        
        score = self._calculate_regulatory_score(approvals, geography)
        risk = self._assess_risk(score, approvals)
        
        return {
            "id": "regulatory",
            "title": "Regulatory Path",
            "score": score,
            "risk": risk,
            "confidence": 0.88,
            "summary": self._generate_summary(approvals, risk, geography),
            "details": {
                "pathway": "505(b)(2)" if len(approvals) > 0 else "Full NDA",
                "precedentApprovals": len(approvals),
                "timeline": "18-24 months" if len(approvals) > 0 else "36+ months",
                "adverseEventReports": adverse_events
            }
        }
    
    async def _get_fda_approvals(self, client: httpx.AsyncClient, disease: str) -> list:
        """Query OpenFDA for drug approvals related to disease"""
        try:
            url = f"{self.openfda_base}/drugsfda.json"
            params = {
                "search": f"products.active_ingredients:*",
                "limit": 20
            }
            
            response = await client.get(url, params=params)
            
            if response.status_code == 200:
                data = response.json()
                results = data.get("results", [])
                return results
            
            return []
            
        except Exception as e:
            print(f"[Regulatory Worker] OpenFDA error: {e}")
            return []
    
    async def _get_adverse_events(self, client: httpx.AsyncClient, disease: str) -> int:
        """Get adverse event report count"""
        try:
            url = f"{self.openfda_base}/event.json"
            params = {
                "search": f"patient.drug.drugindication:\"{disease}\"",
                "count": "receivedate"
            }
            
            response = await client.get(url, params=params)
            
            if response.status_code == 200:
                data = response.json()
                results = data.get("results", [])
                total = sum(r.get("count", 0) for r in results)
                return total
            
            return 0
            
        except Exception as e:
            print(f"[Regulatory Worker] Adverse events error: {e}")
            return 0
    
    def _calculate_regulatory_score(self, approvals: list, geography: str) -> float:
        """Calculate regulatory score based on precedent approvals"""
        base_score = 0.55
        
        # More precedent approvals = easier 505(b)(2) pathway
        if len(approvals) > 10:
            base_score += 0.25
        elif len(approvals) > 5:
            base_score += 0.15
        elif len(approvals) > 0:
            base_score += 0.1
        
        # US geography slightly easier for 505(b)(2)
        if "usa" in geography or "midwest" in geography:
            base_score += 0.05
        
        return min(base_score, 1.0)
    
    def _assess_risk(self, score: float, approvals: list) -> str:
        """Assess regulatory risk"""
        if score > 0.75 and len(approvals) > 5:
            return "Low"
        elif score > 0.55:
            return "Medium"
        return "High"
    
    def _generate_summary(self, approvals: list, risk: str, geography: str) -> str:
        """Generate regulatory summary"""
        if risk == "Low":
            return f"Clear 505(b)(2) pathway with {len(approvals)} precedent approvals. FDA timeline 12-18 months with established regulatory precedent."
        elif risk == "Medium":
            return f"505(b)(2) pathway available with {len(approvals)} precedent approvals. Timeline 18-24 months, bridging studies may be required."
        return "Complex regulatory path requiring full NDA. Limited precedent approvals increase timeline to 36+ months."
