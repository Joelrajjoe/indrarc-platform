import { clinicalAgent } from "./workers/clinical-agent"
import { regulatoryAgent } from "./workers/regulatory-agent"
import { accessAgent } from "./workers/access-agent"
import { ipAgent } from "./workers/ip-agent"
import { manufacturingAgent } from "./workers/manufacturing-agent"

export interface Context {
  disease: string
  geography: string
  payer: string
}

export interface AgentResult {
  id: string
  title: string
  score: number
  risk: "Low" | "Medium" | "High"
  confidence: number
  summary: string
  details?: any
}

export interface OrchestrationResult {
  molecules: string[]
  evidenceCards: AgentResult[]
  simulation: {
    opportunityScore: number
    riskLevel: string
    recommendation: "GO" | "CONSIDER" | "NO-GO"
    timeToMarket: string
    estimatedROI: string
  }
  agentLogs: Array<{
    agent: string
    status: "running" | "complete" | "failed"
    timestamp: number
  }>
}

/**
 * Master Agent - Orchestrates Worker Agents in parallel
 * Each agent is independently replaceable and modular
 */
export class MasterAgent {
  private context: Context

  constructor(context: Context) {
    this.context = context
  }

  /**
   * Execute all Worker Agents in parallel
   * Demonstrates agent-based modular analysis
   */
  async orchestrate(): Promise<OrchestrationResult> {
    console.log("[v0] Master Agent: Starting orchestration for context:", this.context)

    const agentLogs: OrchestrationResult["agentLogs"] = []

    // Track agent execution
    const logAgent = (agent: string, status: "running" | "complete" | "failed") => {
      agentLogs.push({ agent, status, timestamp: Date.now() })
    }

    // Execute all Worker Agents in parallel (simulated)
    logAgent("Clinical Agent", "running")
    logAgent("Regulatory Agent", "running")
    logAgent("Access Agent", "running")
    logAgent("IP Agent", "running")
    logAgent("Manufacturing Agent", "running")

    // Run agents in parallel
    const [clinicalResult, regulatoryResult, accessResult, ipResult, manufacturingResult] = await Promise.all([
      clinicalAgent.analyze(this.context),
      regulatoryAgent.analyze(this.context),
      accessAgent.analyze(this.context),
      ipAgent.analyze(this.context),
      manufacturingAgent.analyze(this.context),
    ])

    logAgent("Clinical Agent", "complete")
    logAgent("Regulatory Agent", "complete")
    logAgent("Access Agent", "complete")
    logAgent("IP Agent", "complete")
    logAgent("Manufacturing Agent", "complete")

    console.log("[v0] Master Agent: All Worker Agents completed")

    // Aggregate results
    const evidenceCards = [clinicalResult, regulatoryResult, accessResult, ipResult, manufacturingResult]

    // Calculate overall opportunity score
    const opportunityScore = this.calculateOpportunityScore(evidenceCards)

    // Determine molecules based on disease
    const molecules = this.identifyMolecules(this.context.disease)

    // Generate simulation outcomes
    const simulation = this.generateSimulation(evidenceCards, opportunityScore)

    console.log("[v0] Master Agent: Orchestration complete. Opportunity Score:", opportunityScore)

    return {
      molecules,
      evidenceCards,
      simulation,
      agentLogs,
    }
  }

  private calculateOpportunityScore(cards: AgentResult[]): number {
    const avgScore = cards.reduce((sum, card) => sum + card.score, 0) / cards.length
    const avgConfidence = cards.reduce((sum, card) => sum + card.confidence, 0) / cards.length
    return (avgScore + avgConfidence) / 2
  }

  private identifyMolecules(disease: string): string[] {
    const moleculeMap: Record<string, string[]> = {
      diabetes: ["Metformin", "GLP-1 Agonists", "SGLT2 Inhibitors"],
      obesity: ["Semaglutide", "Tirzepatide", "Orlistat"],
      alzheimers: ["Donepezil", "Memantine", "Aducanumab"],
      hypertension: ["ACE Inhibitors", "ARBs", "Beta Blockers"],
      copd: ["Bronchodilators", "Corticosteroids", "PDE4 Inhibitors"],
    }
    return moleculeMap[disease] || ["Candidate A", "Candidate B", "Candidate C"]
  }

  private generateSimulation(cards: AgentResult[], opportunityScore: number): OrchestrationResult["simulation"] {
    const riskLevels = cards.map((c) => c.risk)
    const highRiskCount = riskLevels.filter((r) => r === "High").length
    const mediumRiskCount = riskLevels.filter((r) => r === "Medium").length

    let recommendation: "GO" | "CONSIDER" | "NO-GO"
    if (opportunityScore > 0.75 && highRiskCount === 0) {
      recommendation = "GO"
    } else if (opportunityScore < 0.5 || highRiskCount > 1) {
      recommendation = "NO-GO"
    } else {
      recommendation = "CONSIDER"
    }

    return {
      opportunityScore,
      riskLevel: highRiskCount > 0 ? "High" : mediumRiskCount > 0 ? "Medium" : "Low",
      recommendation,
      timeToMarket: "18-24 months",
      estimatedROI: `${(opportunityScore * 5).toFixed(1)}x`,
    }
  }
}
