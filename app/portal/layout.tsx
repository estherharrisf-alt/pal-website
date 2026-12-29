import { BookingsProvider } from "@/components/app/bookings";
import { AppShell } from "@/components/app/shell";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <BookingsProvider>
      <AppShell area="member">{children}</AppShell>
    </BookingsProvider>
  );
}
