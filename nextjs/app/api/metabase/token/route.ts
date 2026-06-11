import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function GET() {
  const secretKey = process.env.METABASE_SECRET_KEY;
  const dashboardId = process.env.METABASE_DASHBOARD_ID || "2";

  if (!secretKey) {
    return NextResponse.json(
      { error: "Missing METABASE_SECRET_KEY environment variable" },
      { status: 500 }
    );
  }

  const payload = {
    resource: { dashboard: parseInt(dashboardId) },
    params: {},
    exp: Math.round(Date.now() / 1000) + 10 * 60, // 10 minute expiration
  };

  try {
    const token = jwt.sign(payload, secretKey);
    return NextResponse.json({ token });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to generate token" },
      { status: 500 }
    );
  }
}
