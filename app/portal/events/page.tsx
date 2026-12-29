import type { Metadata } from "next";
import { EventBooking } from "@/components/app/bookings";
import { ScreenHead } from "@/components/app/ui";

export const metadata: Metadata = { title: "Events, member portal demo" };

export default function PortalEvents() {
  return (
    <>
      <ScreenHead title="Events" text="Register for what is coming up and see what you have booked." />
      <EventBooking />
    </>
  );
}
