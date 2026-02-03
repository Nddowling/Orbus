import { NextRequest, NextResponse } from "next/server";

// MVP reservation endpoint.
// In production, this would:
// 1. Store in a database
// 2. Send email notification to Xhibitly admin
// 3. Trigger CRM integration
// For Tampa demo, it logs the reservation and returns success.

interface ReservationPayload {
  quoteId: string;
  dealerEmail: string;
  dealerName: string;
  company: string;
  boothSize: string;
  showDate: string;
  tier: string;
  tierLabel: string;
  productId: string;
  productSku: string;
  productName: string;
  msrp: number;
  notes: string;
  reservedAt: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ReservationPayload = await request.json();

    // Log the reservation (visible in server console for demo)
    console.log("=== NEW BOOTH RESERVATION ===");
    console.log(`Quote ID:   ${body.quoteId}`);
    console.log(`Dealer:     ${body.dealerName} (${body.dealerEmail})`);
    console.log(`Company:    ${body.company}`);
    console.log(`Booth Size: ${body.boothSize}`);
    console.log(`Show Date:  ${body.showDate}`);
    console.log(`Tier:       ${body.tierLabel}`);
    console.log(`Product:    ${body.productName} (${body.productSku})`);
    console.log(`MSRP:       $${body.msrp.toLocaleString()}`);
    console.log(`Notes:      ${body.notes || "(none)"}`);
    console.log(`Reserved:   ${body.reservedAt}`);
    console.log("=============================");

    return NextResponse.json({
      success: true,
      message: "Reservation received. The Xhibitly admin team has been notified.",
      reservationId: `R-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to process reservation." },
      { status: 400 }
    );
  }
}
