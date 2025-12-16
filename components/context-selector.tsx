"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Sparkles, Search } from "lucide-react"
import { MultiPaneCanvas } from "./multi-pane-canvas"

export function ContextSelector() {
  const [showCanvas, setShowCanvas] = useState(false)
  const [context, setContext] = useState({
    disease: "",
    geography: "",
    payer: "",
    nlQuery: "",
  })

  const handleSimulate = () => {
    if (context.disease && context.geography && context.payer) {
      setShowCanvas(true)
    }
  }

  const handleNLQuery = () => {
    // Parse natural language query
    const query = context.nlQuery.toLowerCase()

    if (query.includes("diabetes") && query.includes("rural") && query.includes("midwest")) {
      setContext({
        disease: "diabetes",
        geography: "rural-midwest",
        payer: "public",
        nlQuery: query,
      })
      setShowCanvas(true)
    }
  }

  if (showCanvas) {
    return <MultiPaneCanvas context={context} onBack={() => setShowCanvas(false)} />
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Context-First Input */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Define Your Context
          </CardTitle>
          <CardDescription>Start with real-world constraints, not molecules</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="disease">Disease Area</Label>
            <Select value={context.disease} onValueChange={(value) => setContext({ ...context, disease: value })}>
              <SelectTrigger id="disease">
                <SelectValue placeholder="Select disease area" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="diabetes">Type 2 Diabetes</SelectItem>
                <SelectItem value="obesity">Obesity</SelectItem>
                <SelectItem value="alzheimers">Alzheimer's Disease</SelectItem>
                <SelectItem value="hypertension">Hypertension</SelectItem>
                <SelectItem value="copd">COPD</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="geography">Geography / Micro-Ecosystem</Label>
            <Select value={context.geography} onValueChange={(value) => setContext({ ...context, geography: value })}>
              <SelectTrigger id="geography">
                <SelectValue placeholder="Select geography" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rural-midwest">Rural Midwest USA</SelectItem>
                <SelectItem value="urban-northeast">Urban Northeast USA</SelectItem>
                <SelectItem value="southern-states">Southern States USA</SelectItem>
                <SelectItem value="western-europe">Western Europe</SelectItem>
                <SelectItem value="emerging-asia">Emerging Asia</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="payer">Payer Type</Label>
            <Select value={context.payer} onValueChange={(value) => setContext({ ...context, payer: value })}>
              <SelectTrigger id="payer">
                <SelectValue placeholder="Select payer type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public / Medicare</SelectItem>
                <SelectItem value="private">Private Insurance</SelectItem>
                <SelectItem value="managed-care">Managed Care</SelectItem>
                <SelectItem value="cash-pay">Cash Pay</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            className="w-full"
            size="lg"
            onClick={handleSimulate}
            disabled={!context.disease || !context.geography || !context.payer}
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Simulate Repurposing Pathway
          </Button>
        </CardContent>
      </Card>

      {/* Natural Language Interface */}
      <Card className="shadow-lg border-accent/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5 text-accent" />
            Natural Language Query
          </CardTitle>
          <CardDescription>Describe your scenario in plain language</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Try examples like:</p>
              <ul className="text-sm space-y-1 text-foreground">
                <li>• "Show me diabetes repurposing in rural Midwest"</li>
                <li>• "Find obesity treatments for private payers in urban areas"</li>
                <li>• "Alzheimer's opportunities for European public health"</li>
              </ul>
            </div>

            <div className="space-y-2">
              <Label htmlFor="nlQuery">Your Query</Label>
              <Input
                id="nlQuery"
                placeholder="Describe your repurposing scenario..."
                value={context.nlQuery}
                onChange={(e) => setContext({ ...context, nlQuery: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleNLQuery()
                  }
                }}
              />
            </div>

            <Button
              className="w-full bg-transparent"
              variant="outline"
              size="lg"
              onClick={handleNLQuery}
              disabled={!context.nlQuery}
            >
              <Search className="w-4 h-4 mr-2" />
              Parse & Simulate
            </Button>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              Master Agent routes your query to relevant Worker Agents for instant insights
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
