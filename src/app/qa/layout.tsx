import { PortalLayout } from "@/components/portal-layout";

export default function QALayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalLayout role="qa">{children}</PortalLayout>;
}
