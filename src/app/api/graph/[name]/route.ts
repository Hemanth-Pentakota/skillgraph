import { NextResponse } from "next/server";
import { driver } from "@/lib/neo4j";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (d:Developer {name: $name})-[:HAS_SKILL]->(s:Skill)
      MATCH (d)-[:WORKED_ON]->(p:Project)
      MATCH (s)-[:USED_IN]->(p)
      MATCH (p)-[:USES]->(t:Technology)

      RETURN
        d.name AS developer,
        s.name AS skill,
        p.name AS project,
        t.name AS technology
      ORDER BY skill, project, technology
      `,
      { name }
    );

    const connections = result.records.map((record) => ({
      developer: record.get("developer"),
      skill: record.get("skill"),
      project: record.get("project"),
      technology: record.get("technology"),
    }));

    return NextResponse.json(connections);
  } catch (error) {
    console.error("Graph query failed:", error);

    return NextResponse.json(
      { error: "Failed to fetch graph connections" },
      { status: 500 }
    );
  } finally {
    await session.close();
  }
}