"""
Access Worker Agent
Analyzes market access and payer dynamics
"""
import asyncio
from typing import Dict, Any


class AccessWorker:
    """
    Access Agent - Market access and reimbursement analysis
    
    Note: Most payer formulary APIs require paid access
    This worker uses heuristic models based on disease/payer type
    """
    
    async def analyze(self, context: Dict[str, str]) -> Dict[str, Any]:
        """Analyze market access landscape"""
        print(f"[Access Worker] Analyzing: {context}")
        
        disease = context.get("disease", "").lower()
        payer = context.get("payer", "").lower()
        geography = context.get("geography", "").lower()
        
        # Simulate analysis delay
        await asyncio.sleep(0.5)
        
        score = self._calculate_access_score(disease, payer, geography)
        risk = self._assess_risk(score)
        
        return {
            "id": "access",
            "title": "Market Access",
            "score": score,
            "risk": risk,
            "confidence": 0.82,
            "summary": self._generate_summary(payer, disease, risk),
            "details": {
                "payerType": payer,
                "coverage": "Medicare Part D" if payer == "public" else "Commercial formularies",
                "reimbursementLikelihood": "High" if score > 0.7 else "Moderate",
                "competitiveLandscape": self._get_competitive_intensity(disease)
            }
        }
    
    def _calculate_access_score(self, disease: str, payer: str, geography: str) -> float:
        """Calculate access score based on disease/payer dynamics"""
        base_score = 0.6
        
        # Public payers (Medicare/Medicaid) often have better coverage for chronic diseases
        if payer == "public":
            base_score += 0.12
        
        # High-need diseases get better coverage
        high_need_diseases = ["diabetes", "hypertension", "copd", "alzheimers"]
        if disease in high_need_diseases:
            base_score += 0.08
        
        # Rural access can be challenging
        if "rural" in geography:
            base_score -= 0.12
        
        return min(max(base_score, 0), 1.0)
    
    def _assess_risk(self, score: float) -> str:
        """Assess access risk"""
        if score > 0.75:
            return "Low"
        elif score > 0.55:
            return "Medium"
        return "High"
    
    def _get_competitive_intensity(self, disease: str) -> str:
        """Assess competitive landscape"""
        high_competition = ["diabetes", "hypertension", "obesity"]
        if disease in high_competition:
            return "High - multiple alternatives available"
        return "Moderate - differentiation opportunity exists"
    
    def _generate_summary(self, payer: str, disease: str, risk: str) -> str:
        """Generate access summary"""
        if risk == "Low":
            return f"Strong {payer} payer coverage anticipated. Formulary positioning competitive with cost-effective value proposition."
        elif risk == "Medium":
            return f"{payer.capitalize()} payer coverage feasible. Differentiation and health economics data will strengthen formulary access."
        return f"Market access challenges with {payer} payers. Comprehensive HEOR strategy and payer engagement critical."
