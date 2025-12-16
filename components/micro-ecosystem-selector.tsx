"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Building2, Users } from "lucide-react"

interface MicroEcosystemSelectorProps {
  context: {
    disease: string
    geography: string
    payer: string
  }
}

export function MicroEcosystemSelector({ context }: MicroEcosystemSelectorProps) {
  const formatLabel = (value: string) => {
    return value
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <Card className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border-primary/20">
      <CardContent className="py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Active Context:</span>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <Badge className="bg-primary text-primary-foreground" variant="secondary">
              <Users className="w-3 h-3 mr-1" />
              {formatLabel(context.disease)}
            </Badge>
            <Badge className="bg-secondary text-secondary-foreground" variant="secondary">
              <MapPin className="w-3 h-3 mr-1" />
              {formatLabel(context.geography)}
            </Badge>
            <Badge className="bg-accent text-accent-foreground" variant="secondary">
              <Building2 className="w-3 h-3 mr-1" />
              {formatLabel(context.payer)}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
