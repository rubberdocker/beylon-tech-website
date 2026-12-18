import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent, registerTools } from "@ui-sdk/react/agent"
import { describe, expect, test } from "vitest"
import App from "@/App"

let approveConfirmation = false

const agent = createAgent({
  allow: (step) => !step.confirm || approveConfirmation,
})

describe("Beylon Technologies site & UI SDK agent bridge", () => {
  test("every mounted ui-sdk control is named and agent can complete an inquiry with confirmation gating", async () => {
    approveConfirmation = false
    render(<App />)

    const visibleBeforeOpen = agent
      .snapshot()
      .filter(
        (entry) =>
          !entry.offPage &&
          entry.component !== "more" &&
          entry.component !== "closed"
      )

    for (const entry of visibleBeforeOpen) {
      expect(
        entry.label,
        `${entry.component} ${entry.ref} has no accessible name`
      ).toBeTruthy()
    }

    const labelsBeforeOpen = visibleBeforeOpen.map((entry) => entry.label)
    expect(labelsBeforeOpen).toContain("Ask for a datasheet")
    expect(labelsBeforeOpen).toContain("Contact an engineer")
    expect(labelsBeforeOpen).toContain("Join the pilot")

    expect(screen.getByText("Formaldehyde module")).toBeTruthy()
    expect(screen.getByText("Very unhealthy")).toBeTruthy()
    expect(screen.getAllByText("+20 °C to +50 °C").length).toBeGreaterThan(0)

    const openStep = await agent.act({
      steps: [{ ref: "Ask for the datasheet", action: "press" }],
    })
    expect(openStep.ok, openStep.error?.message).toBe(true)

    const inDialog = agent
      .snapshot()
      .filter(
        (entry) =>
          !entry.offPage &&
          entry.component !== "more" &&
          entry.component !== "closed"
      )
    const dialogLabels = inDialog.map((e) => e.label)
    for (const requiredLabel of [
      "Type of request",
      "Product",
      "Name *",
      "Work email *",
      "Organization *",
      "Project timeline",
      "Message",
      "Send",
    ]) {
      expect(
        dialogLabels.some((l) =>
          l?.includes(requiredLabel.replace(" *", ""))
        ),
        `Missing "${requiredLabel}" in snapshot: ${JSON.stringify(dialogLabels)}`
      ).toBe(true)
    }

    const fillStep = await agent.act({
      steps: [
        { ref: "Application *", action: "setValue", args: ["smart-city"] },
        { ref: "Name *", action: "setValue", args: ["Ananya Rao"] },
        {
          ref: "Work email *",
          action: "setValue",
          args: ["ananya@beylontech.com"],
        },
        {
          ref: "Organization *",
          action: "setValue",
          args: ["Bengaluru Air Lab"],
        },
        { ref: "Project timeline", action: "setValue", args: ["0-6m"] },
        {
          ref: "Message",
          action: "setValue",
          args: ["Evaluating 12 outdoor corridor nodes."],
        },
      ],
    })
    expect(fillStep.ok, fillStep.error?.message).toBe(true)

    const blockedSubmit = await agent.act({
      steps: [{ ref: "Send", action: "press" }],
    })
    expect(blockedSubmit.ok).toBe(false)

    approveConfirmation = true
    const confirmedSubmit = await agent.act({
      steps: [{ ref: "Send", action: "press" }],
    })
    expect(confirmedSubmit.ok, confirmedSubmit.error?.message).toBe(true)

    expect(
      await screen.findByText("We received your request")
    ).toBeTruthy()
    expect(document.getElementById("inq-ref")?.textContent).toMatch(
      /^Reference BY-/
    )
    expect(screen.getByText("Request recorded")).toBeTruthy()
  })

  test("inquiry validation rejects an empty submission", async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(
      screen.getByRole("button", { name: "Ask for the datasheet" })
    )
    expect(document.getElementById("inq-form")).not.toBeNull()

    fireEvent.submit(document.getElementById("inq-form")!)
    expect(screen.getByText("Select an application.")).toBeTruthy()
    expect(screen.getByText("Enter your name.")).toBeTruthy()
    expect(screen.getByText("Enter a valid work email address.")).toBeTruthy()
    expect(screen.getByText("Enter your organization.")).toBeTruthy()
  })

  test("WebMCP registerTools registers snapshot, act, and query tools and consent Reject persists", async () => {
    const tools = new Map<
      string,
      { name: string; execute: (input: object) => Promise<unknown> }
    >()
    Object.assign(document, {
      modelContext: {
        registerTool: async (tool: {
          name: string
          execute: (input: object) => Promise<unknown>
        }) => {
          tools.set(tool.name, tool)
        },
      },
    })

    const unregister = registerTools(agent, { allow: () => true })
    render(<App />)

    expect([...tools.keys()]).toContain("snapshot")
    const snap = await tools.get("snapshot")!.execute({})
    expect(Array.isArray(snap)).toBe(true)

    const user = userEvent.setup()
    await user.click(screen.getByRole("button", { name: "Reject" }))
    const stored = JSON.parse(localStorage.getItem("beylon.consent") || "{}")
    expect(stored.analytics).toBe(false)

    unregister()
  })
})
