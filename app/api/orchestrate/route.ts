export async function POST(request: Request) {
  try {
    const context = await request.json()

    console.log("[Next.js API] Received orchestration request:", context)

    // Call Python backend (running locally or deployed)
    const pythonBackendUrl = process.env.PYTHON_BACKEND_URL || "http://localhost:8000/orchestrate"

    // For now, fall back to TypeScript agents if Python backend is not available
    // In production, this would always call Python backend
    const usePythonBackend = true // Set to true when Python backend is running

    if (usePythonBackend) {
      console.log("[v0] Using Python backend with live pharmaceutical APIs")

      try {
        const response = await fetch(pythonBackendUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(context),
        })

        if (!response.ok) {
          throw new Error(`Python backend error: ${response.statusText}`)
        }

        const results = await response.json()

        return Response.json({
          ...results,
          dataSource: "live-apis",
          backendType: "python",
        })
      } catch (error) {
        console.error("[v0] Failed to connect to Python backend:", error)
        console.log("[v0] Falling back to TypeScript agents with mock data")
        // Fall through to TypeScript agents
      }
    }

    // Fallback to TypeScript agents for development
    console.log("[v0] Using TypeScript agents with intelligent mock data")
    const { MasterAgent } = await import("@/lib/agents/master-agent")
    const masterAgent = new MasterAgent(context)
    const results = await masterAgent.orchestrate()

    return Response.json({
      ...results,
      dataSource: "mock-data",
      backendType: "typescript",
    })
  } catch (error) {
    console.error("[Next.js API] Orchestration error:", error)
    return Response.json({ error: "Failed to orchestrate analysis" }, { status: 500 })
  }
}
