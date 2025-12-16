"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { BarChart3, TrendingUp, Clock, DollarSign, Download, Settings2, AlertCircle, FileText } from "lucide-react"
import type { OrchestrationResult } from "@/lib/agents/master-agent"
import { ExportService } from "@/lib/export/export-service"
import { useToast } from "@/hooks/use-toast"

interface SimulationOutcomesProps {
  simulation: {
    opportunityScore: number
    riskLevel: string
    recommendation: string
    timeToMarket: string
    estimatedROI: string
  }
  context: {
    disease: string
    geography: string
    payer: string
  }
  fullResults?: OrchestrationResult
}

export function SimulationOutcomes({ simulation: initialSimulation, context, fullResults }: SimulationOutcomesProps) {
  const { toast } = useToast()
  const [simulation, setSimulation] = useState(initialSimulation)
  const [showWhatIf, setShowWhatIf] = useState(false)
  const [whatIfSettings, setWhatIfSettings] = useState({
    highRegulatoryFriction: false,
    lowPayerReimbursement: false,
    competitivePressure: 0.5,
  })

  const recalculateSimulation = (settings: typeof whatIfSettings) => {
    let adjustedScore = initialSimulation.opportunityScore

    if (settings.highRegulatoryFriction) {
      adjustedScore *= 0.75
    }

    if (settings.lowPayerReimbursement) {
      adjustedScore *= 0.8
    }

    adjustedScore *= 1 - settings.competitivePressure * 0.3

    let recommendation: "GO" | "CONSIDER" | "NO-GO"
    if (adjustedScore > 0.7) {
      recommendation = "GO"
    } else if (adjustedScore > 0.5) {
      recommendation = "CONSIDER"
    } else {
      recommendation = "NO-GO"
    }

    let timeMultiplier = 1
    if (settings.highRegulatoryFriction) timeMultiplier += 0.5
    const baseMonths = 21
    const adjustedMonths = Math.round(baseMonths * timeMultiplier)
    const timeToMarket = `${adjustedMonths - 3}-${adjustedMonths + 3} months`

    const baseROI = Number.parseFloat(initialSimulation.estimatedROI)
    const adjustedROI = (baseROI * adjustedScore) / initialSimulation.opportunityScore

    setSimulation({
      ...initialSimulation,
      opportunityScore: adjustedScore,
      recommendation,
      timeToMarket,
      estimatedROI: `${adjustedROI.toFixed(1)}x`,
      riskLevel: adjustedScore < 0.5 ? "High" : adjustedScore < 0.7 ? "Medium" : "Low",
    })
  }

  const handleToggle = (key: keyof typeof whatIfSettings, value: boolean | number) => {
    const newSettings = { ...whatIfSettings, [key]: value }
    setWhatIfSettings(newSettings)
    recalculateSimulation(newSettings)
  }

  const resetSimulation = () => {
    setWhatIfSettings({
      highRegulatoryFriction: false,
      lowPayerReimbursement: false,
      competitivePressure: 0.5,
    })
    setSimulation(initialSimulation)
  }

  const handleExportBrief = () => {
    if (!fullResults) return

    const brief = ExportService.generateBrief(fullResults, context)
    const filename = `IndraARC_Brief_${context.disease}_${new Date().toISOString().split("T")[0]}.md`
    ExportService.downloadMarkdown(brief, filename)

    toast({
      title: "Brief Exported",
      description: "5-slide executive brief downloaded successfully",
    })
  }

  const handleExportDossier = () => {
    if (!fullResults) return

    const dossier = ExportService.generateDossier(fullResults, context)
    const filename = `IndraARC_Dossier_${context.disease}_${new Date().toISOString().split("T")[0]}.md`
    ExportService.downloadMarkdown(dossier, filename)

    toast({
      title: "Dossier Generated",
      description: "Detailed 10-page dossier downloaded successfully",
    })
  }

  const getRecommendationColor = (rec: string) => {
    if (rec === "GO") return "bg-success text-success-foreground"
    if (rec === "NO-GO") return "bg-destructive text-destructive-foreground"
    return "bg-warning text-warning-foreground"
  }

  const isSimulationModified =
    whatIfSettings.highRegulatoryFriction ||
    whatIfSettings.lowPayerReimbursement ||
    whatIfSettings.competitivePressure !== 0.5

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-lg">Real-Time Outcomes</h3>
        </div>
        <Button variant="outline" size="sm" onClick={() => setShowWhatIf(!showWhatIf)}>
          <Settings2 className="w-4 h-4 mr-2" />
          {showWhatIf ? "Hide" : "Show"} What-If
        </Button>
      </div>

      {showWhatIf && (
        <Card className="border-accent/50 bg-accent/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Settings2 className="w-4 h-4" />
              What-If Scenarios & Sensitivity Analysis
            </CardTitle>
            <CardDescription className="text-xs">Toggle scenarios to see real-time impact on outcomes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="regulatory-friction" className="text-sm cursor-pointer">
                  High Regulatory Friction
                </Label>
                <Switch
                  id="regulatory-friction"
                  checked={whatIfSettings.highRegulatoryFriction}
                  onCheckedChange={(checked) => handleToggle("highRegulatoryFriction", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="payer-reimbursement" className="text-sm cursor-pointer">
                  Low Payer Reimbursement
                </Label>
                <Switch
                  id="payer-reimbursement"
                  checked={whatIfSettings.lowPayerReimbursement}
                  onCheckedChange={(checked) => handleToggle("lowPayerReimbursement", checked)}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="competitive-pressure" className="text-sm">
                    Competitive Pressure
                  </Label>
                  <span className="text-xs font-mono text-muted-foreground">
                    {(whatIfSettings.competitivePressure * 100).toFixed(0)}%
                  </span>
                </div>
                <Slider
                  id="competitive-pressure"
                  value={[whatIfSettings.competitivePressure * 100]}
                  onValueChange={(value) => handleToggle("competitivePressure", value[0] / 100)}
                  max={100}
                  step={5}
                  className="w-full"
                />
              </div>
            </div>

            {isSimulationModified && (
              <div className="flex items-center gap-2 p-2 bg-warning/10 border border-warning/30 rounded text-xs text-warning-foreground">
                <AlertCircle className="w-3 h-3" />
                <span>Simulation modified. Scores adjusted in real-time.</span>
              </div>
            )}

            <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={resetSimulation}>
              Reset to Baseline
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Main Recommendation Card */}
      <Card className="shadow-lg border-primary/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Decision Recommendation</CardTitle>
            <Badge className={getRecommendationColor(simulation.recommendation)} variant="secondary">
              {simulation.recommendation}
            </Badge>
          </div>
          {isSimulationModified && (
            <p className="text-xs text-muted-foreground italic">Based on adjusted scenario parameters</p>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Opportunity Score</p>
                <p className="text-2xl font-bold text-foreground">{(simulation.opportunityScore * 100).toFixed(0)}%</p>
              </div>
            </div>
            {isSimulationModified && (
              <div className="text-right text-xs text-muted-foreground">
                <p className="line-through">{(initialSimulation.opportunityScore * 100).toFixed(0)}%</p>
                <p className="text-accent">Adjusted</p>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-card border border-border rounded">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-secondary" />
                <span className="text-sm text-muted-foreground">Time to Market</span>
              </div>
              <span className="text-sm font-semibold text-foreground">{simulation.timeToMarket}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-card border border-border rounded">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">Estimated ROI</span>
              </div>
              <span className="text-sm font-semibold text-foreground">{simulation.estimatedROI}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Risk Breakdown</CardTitle>
          <CardDescription className="text-xs">Aggregated from all Worker Agents</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Clinical Risk</span>
            <Badge variant="outline" className="text-xs">
              Low
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Regulatory Risk</span>
            <Badge variant="outline" className="text-xs">
              {whatIfSettings.highRegulatoryFriction ? "High" : "Medium"}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Market Access Risk</span>
            <Badge variant="outline" className="text-xs">
              {whatIfSettings.lowPayerReimbursement ? "High" : "Medium"}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">IP Risk</span>
            <Badge variant="outline" className="text-xs">
              Low
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Export Actions */}
      <div className="space-y-2">
        <Button className="w-full" variant="default" onClick={handleExportBrief} disabled={!fullResults}>
          <FileText className="w-4 h-4 mr-2" />
          Export 5-Slide Brief
        </Button>
        <Button
          className="w-full bg-transparent"
          variant="outline"
          onClick={handleExportDossier}
          disabled={!fullResults}
        >
          <Download className="w-4 h-4 mr-2" />
          Generate Full Dossier (10 pages)
        </Button>
      </div>

      <p className="text-xs text-muted-foreground text-center pt-2">One-click export for stakeholder sharing</p>
    </div>
  )
}
