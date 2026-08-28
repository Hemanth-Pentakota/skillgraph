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
      MATCH (d:Developer {name: $name})

      OPTIONAL MATCH (d)-[:HAS_SKILL]->(s:Skill)
      WITH d, collect(DISTINCT s.name) AS skills

      OPTIONAL MATCH (d)-[:WORKED_ON]->(p:Project)
      WITH d, skills, collect(DISTINCT p.name) AS projects

      OPTIONAL MATCH (d)-[:WORKED_ON]->(p2:Project)-[:USES]->(t:Technology)
      WITH d, skills, projects, collect(DISTINCT t.name) AS technologies

      RETURN
        d.name AS name,
        d.role AS role,
        skills,
        projects,
        technologies
      `,
      { name }
    );

    if (result.records.length === 0) {
      return NextResponse.json(
        { error: "Developer not found" },
        { status: 404 }
      );
    }

    const record = result.records[0];

    return NextResponse.json({
      name: record.get("name"),
      role: record.get("role"),
      skills: record.get("skills"),
      projects: record.get("projects"),
      technologies: record.get("technologies"),
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch developer" },
      { status: 500 }
    );
  } finally {
    await session.close();
  }
}