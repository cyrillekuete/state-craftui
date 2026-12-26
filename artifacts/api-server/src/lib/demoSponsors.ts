// Fictional placeholders, shown only while there are no live paid sponsors.
// Set SHOW_DEMO_SPONSORS=false to hide them.
const demo = (
  id: string,
  companyName: string,
  tier: "headline" | "featured" | "category",
  tagline: string,
  categorySlug: string | null = null,
) => ({
  id: `demo-${id}`,
  companyName,
  websiteUrl: "",
  tagline,
  logoLightUrl: "",
  logoDarkUrl: null,
  tier,
  categorySlug,
  placeholder: true,
});

export const demoSponsors = [
  demo("northwind", "Northwind Labs", "headline", "Evals and tracing for agents that ship to production."),
  demo("meridian", "Meridian", "featured", "Durable tool execution with retries built in."),
  demo("lattice", "Latticework", "category", "Token streaming that never shifts your layout.", "streaming-reasoning"),
  demo("quarry", "Quarry", "category", "Search and citations for grounded answers.", "tool-calls-citations"),
];
