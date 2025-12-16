"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Loader2 } from "lucide-react"
import { MolecularGraphExplorer } from "./molecular-graph-explorer"
import { EvidenceCards } from "./evidence-cards"
import { SimulationOutcomes } from "./simulation-outcomes"
import { MicroEcosystemSelector } from "./micro-ecosystem-selector"
import type { OrchestrationResult } from "@/lib/agents/master-agent"

interface MultiPaneCanvasProps {
  context: {
    disease: string
    geography: string
    payer: string
    nlQuery?: string
  }
  onBack: () => void
}

export function MultiPaneCanvas({ context, onBack }: MultiPaneCanvasProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(true)
  const [agentResults, setAgentResults] = useState<OrchestrationResult | null>(null)
  const [agentLogs, setAgentLogs] = useState<string[]>([])
  const [dataSource, setDataSource] = useState<"mock-data" | "live-apis">("mock-data")

  useEffect(() => {
    const runOrchestration = async () => {
      setIsAnalyzing(true)
      setAgentLogs(["Master Agent: Starting orchestration..."])

      try {
        const response = await fetch("/api/orchestrate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(context),
        })

        if (!response.ok) {
          throw new Error("Orchestration failed")
        }

        const results = await response.json()

        setAgentResults(results)
        setDataSource(results.dataSource || "mock-data")
        setAgentLogs([
          "Master Agent: Orchestration complete",
          `Analyzed by ${results.evidenceCards.length} Worker Agents`,
          `Opportunity Score: ${(results.simulation.opportunityScore * 100).toFixed(0)}%`,
        ])
      } catch (error) {
        console.error("[v0] Orchestration error:", error)
        setAgentLogs(["Error: Failed to complete orchestration"])
      } finally {
        setIsAnalyzing(false)
      }
    }

    runOrchestration()
  }, [context])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Context Selection
        </Button>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 border border-border">
          <div
            className={`w-2 h-2 rounded-full ${
              dataSource === "live-apis" ? "bg-green-500 animate-pulse" : "bg-yellow-500"
            }`}
          />
          <span className="text-xs font-medium">{dataSource === "live-apis" ? "Live APIs" : "Mock Data"}</span>
        </div>
      </div>

      <MicroEcosystemSelector context={context} />

      {isAnalyzing ? (
        <div className="flex items-center justify-center p-24 bg-card rounded-lg border border-border">
          <div className="text-center space-y-4">
            <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
            <div>
              <h3 className="text-xl font-semibold mb-2">Master Agent Orchestrating Analysis</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Worker Agents executing in parallel across clinical, regulatory, access, and IP domains...
              </p>
              <div className="space-y-1">
                {agentLogs.map((log, i) => (
                  <p key={i} className="text-xs text-muted-foreground font-mono">
                    {log}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : agentResults ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-3">
            <MolecularGraphExplorer molecules={agentResults.molecules} context={context} />
          </div>

          <div className="lg:col-span-5">
            <EvidenceCards cards={agentResults.evidenceCards} />
          </div>

          <div className="lg:col-span-4">
            <SimulationOutcomes simulation={agentResults.simulation} context={context} fullResults={agentResults} />
          </div>
        </div>
      ) : null}
    </div>
  )
}
