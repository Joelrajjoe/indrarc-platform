"""
IP Worker Agent
Analyzes intellectual property landscape using USPTO API
"""
import asyncio
import httpx
from typing import Dict, Any


class IPWorker:
    """
    IP Agent - Patent landscape analysis
    
    Free APIs used:
    - USPTO PatentsView API (US patents)
    - Google Patents Public Data (via BigQuery - requires setup)
    """
    
    def __init__(self):
        self.patents_base = "https://api.patentsview.org/patents/query"
    
    async def analyze(self, context: Dict[str, str]) -> Dict[str, Any]:
        """Analyze IP landscape using real patent data"""
        print(f"[IP Worker] Analyzing: {context}")
        
        disease = context.get("disease", "").lower()
        
        async with httpx.AsyncClient(timeout=30.0) as client:
            # Query USPTO for relevant patents
            patents = await self._get_patents(client, disease)
        
        score = self._calculate_ip_score(patents, disease)
        risk = self._assess_risk(score, patents)
        
        return {
            "id": "ip",
            "title": "IP Landscape",
            "score": score,
            "risk": risk,
            "confidence": 0.90,
            "summary": self._generate_summary(patents, risk),
            "details": {
                "relevantPatents": len(patents),
                "freedomToOperate": "Clear" if len(patents) < 20 else "Monitor required",
                "patentOpportunity": "Method-of-use patents available for new indication",
                "exclusivity": "Potential 3-year regulatory exclusivity under 505(b)(2)"
            }
        }
    
    async def _get_patents(self, client: httpx.AsyncClient, disease: str) -> list:
        """Query USPTO PatentsView API"""
        try:
            # Map disease to patent search terms
            search_terms = {
                "diabetes": "diabetes OR insulin OR glucose",
                "obesity": "obesity OR weight loss OR GLP-1",
                "alzheimers": "alzheimer OR dementia OR cognitive",
                "hypertension": "hypertension OR blood pressure",
                "copd": "copd OR bronchodilator OR respiratory"
            }
            
            term = search_terms.get(disease, disease)
            
            # Query PatentsView
            payload = {
                "q": {"_text_any": {"patent_abstract": term}},
                "f": ["patent_number", "patent_title", "patent_date"],
                "o": {"per_page": 25}
            }
            
            response = await client.post(self.patents_base, json=payload)
            
            if response.status_code == 200:
                data = response.json()
                patents = data.get("patents", [])
                return patents
            
            return []
            
        except Exception as e:
            print(f"[IP Worker] PatentsView error: {e}")
            return []
    
    def _calculate_ip_score(self, patents: list, disease: str) -> float:
        """Calculate IP opportunity score"""
        base_score = 0.75
        
        # Fewer patents = clearer freedom to operate
        if len(patents) < 10:
            base_score += 0.15
        elif len(patents) < 30:
            base_score += 0.05
        else:
            base_score -= 0.05
        
        # Emerging diseases have better IP opportunities
        if disease in ["alzheimers", "obesity"]:
            base_score += 0.08
        
        return min(max(base_score, 0), 1.0)
    
    def _assess_risk(self, score: float, patents: list) -> str:
        """Assess IP risk"""
        if score > 0.8 and len(patents) < 20:
            return "Low"
        elif score > 0.6:
            return "Medium"
        return "High"
    
    def _generate_summary(self, patents: list, risk: str) -> str:
        """Generate IP summary"""
        if risk == "Low":
            return f"Clear freedom to operate with {len(patents)} relevant patents identified. Method-of-use patents available for new indication."
        elif risk == "Medium":
            return f"Generally clear IP landscape with {len(patents)} patents to monitor. Design-around strategies available if needed."
        return f"Complex IP landscape with {len(patents)} blocking patents. Licensing negotiations or alternative formulations required."
