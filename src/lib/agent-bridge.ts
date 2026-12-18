import { createAgent, registerTools } from "@ui-sdk/react/agent"

let bridgeMounted = false

export function initWebMcpAgentBridge(
  confirmHandler?: (message: string) => boolean | Promise<boolean>
): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {}
  }

  if (bridgeMounted) {
    return () => {}
  }

  bridgeMounted = true
  const agent = createAgent({
    allow: (step) => {
      if (!step.confirm) return true
      if (confirmHandler) return confirmHandler(step.confirm)
      return window.confirm(step.confirm)
    },
  })

  const unregister = registerTools(agent, {
    allow: () => true,
  })

  return () => {
    unregister()
    bridgeMounted = false
  }
}
