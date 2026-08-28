import { NextResponse } from "next/server";
import { driver } from "@/lib/neo4j";

export async function GET() {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (d:Developer)
      RETURN d.name AS name, d.role AS role
      ORDER BY d.name
    `);

    const developers = result.records.map((record) => ({
      name: record.get("name"),
      role: record.get("role"),
    }));

    return NextResponse.json(developers);
  } catch (error) {
    console.error("Failed to fetch developers:", error);

    return NextResponse.json(
      { error: "Failed to fetch developers" },
      { status: 500 }
    );
  } finally {
    await session.close();
  }
}