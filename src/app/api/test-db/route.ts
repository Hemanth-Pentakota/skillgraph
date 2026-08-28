import { NextResponse } from "next/server";
import { driver } from "@/lib/neo4j";

export async function GET() {
  try {
    await driver.verifyConnectivity();

    return NextResponse.json({
      success: true,
      message: "CognoDB connected successfully!",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to connect to CognoDB",
      },
      { status: 500 }
    );
  }
}