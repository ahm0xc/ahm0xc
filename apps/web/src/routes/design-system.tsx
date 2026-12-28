import { createFileRoute } from "@tanstack/react-router";

import DesignSystemPage from "~/components/design-system/design-system-page";

export const Route = createFileRoute("/design-system")({
  head: () => ({ meta: [{ title: "Design system · Ahmed" }] }),
  component: DesignSystemPage,
});
