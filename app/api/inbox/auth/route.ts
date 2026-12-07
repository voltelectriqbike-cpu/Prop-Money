import { NextRequest, NextResponse } from "next/server";
import {
  claimInitialPasscode,
  getAuthSetupStatus,
  issueSessionToken,
  verifyPasscode,
} from "@/lib/inbox-auth";
import { getZohoConfigStatus } from "@/lib/zoho-mail";

export async function GET() {
  return NextResponse.json({
    ...getAuthSetupStatus(),
    zohoStatus: getZohoConfigStatus(),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      action?: unknown;
      passcode?: unknown;
    };

    const action = typeof body.action === "string" ? body.action : "login";
    const passcode = typeof body.passcode === "string" ? body.passcode : "";

    if (!passcode) {
      return NextResponse.json(
        { error: "Passcode is required." },
        { status: 400 }
      );
    }

    if (action === "claim") {
      const result = claimInitialPasscode(passcode);
      if (!result.ok) {
        return NextResponse.json(
          { error: result.error || "Unable to claim admin passcode." },
          { status: 400 }
        );
      }
      const session = issueSessionToken();
      return NextResponse.json({ ok: true, ...session });
    }

    const valid = verifyPasscode(passcode);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid passcode. Please try again." },
        { status: 401 }
      );
    }

    const session = issueSessionToken();
    return NextResponse.json({ ok: true, ...session });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
