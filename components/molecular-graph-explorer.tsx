"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Network } from "lucide-react"

interface MolecularGraphExplorerProps {
  molecules: string[]
  context: {
    disease: string
    geography: string
    payer: string
  }
}

export function MolecularGraphExplorer({ molecules, context }: MolecularGraphExplorerProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Network className="w-4 h-4 text-primary" />
          Molecular Graph
        </CardTitle>
        <CardDescription className="text-xs">Relationship explorer</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Graph Visualization Placeholder */}
        <div className="relative h-64 bg-muted rounded-lg p-4 flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 200 200">
            {/* Central disease node */}
            <circle cx="100" cy="100" r="20" fill="hsl(var(--primary))" opacity="0.9" />
            <text x="100" y="105" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">
              {context.disease.substring(0, 8)}
            </text>

            {/* Drug nodes */}
            <circle cx="50" cy="50" r="15" fill="hsl(var(--secondary))" opacity="0.8" />
            <text x="50" y="54" textAnchor="middle" fill="white" fontSize="6">
              Drug A
            </text>
            <line x1="70" y1="60" x2="85" y2="85" stroke="hsl(var(--border))" strokeWidth="1" />

            <circle cx="150" cy="50" r="15" fill="hsl(var(--secondary))" opacity="0.8" />
            <text x="150" y="54" textAnchor="middle" fill="white" fontSize="6">
              Drug B
            </text>
            <line x1="130" y1="60" x2="115" y2="85" stroke="hsl(var(--border))" strokeWidth="1" />

            <circle cx="50" cy="150" r="15" fill="hsl(var(--accent))" opacity="0.8" />
            <text x="50" y="154" textAnchor="middle" fill="white" fontSize="6">
              Target
            </text>
            <line x1="70" y1="140" x2="85" y2="115" stroke="hsl(var(--border))" strokeWidth="1" />

            <circle cx="150" cy="150" r="15" fill="hsl(var(--accent))" opacity="0.8" />
            <text x="150" y="154" textAnchor="middle" fill="white" fontSize="6">
              Path
            </text>
            <line x1="130" y1="140" x2="115" y2="115" stroke="hsl(var(--border))" strokeWidth="1" />
          </svg>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-foreground">Candidate Molecules</p>
          <div className="space-y-2">
            {molecules.map((molecule, index) => (
              <div
                key={molecule}
                className="flex items-center justify-between p-2 bg-muted/50 rounded border border-border hover:border-primary transition-colors cursor-pointer"
              >
                <span className="text-xs font-medium">{molecule}</span>
                <Badge variant="secondary" className="text-xs">
                  Rank {index + 1}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-border">
          <p className="text-xs text-muted-foreground italic">Production uses Neo4j-backed knowledge graph</p>
        </div>
      </CardContent>
    </Card>
  )
}
