import { PortalLayout } from "@/components/portal-layout";

export default function ContributorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalLayout role="contributor">{children}</PortalLayout>;
}
