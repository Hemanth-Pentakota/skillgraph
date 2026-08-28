import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function seed() {
  const { driver } = await import("@/lib/neo4j");

  const session = driver.session();

  try {
    // Clear existing database
    await session.run("MATCH (n) DETACH DELETE n");

    // DEVELOPERS
    await session.run(
      `
      UNWIND $developers AS developer
      CREATE (:Developer {
        name: developer.name,
        role: developer.role
      })
      `,
      {
        developers: [
          { name: "Alice", role: "Frontend Developer" },
          { name: "Bob", role: "Backend Developer" },
          { name: "Charlie", role: "Fullstack Developer" },
          { name: "David", role: "AI Engineer" },
          { name: "Emma", role: "Software Engineer" },
        ],
      }
    );

    // SKILLS
    await session.run(
      `
      UNWIND $skills AS skill
      CREATE (:Skill {
        name: skill.name
      })
      `,
      {
        skills: [
          { name: "JavaScript" },
          { name: "TypeScript" },
          { name: "React" },
          { name: "Node.js" },
          { name: "Python" },
          { name: "Next.js" },
          { name: "Machine Learning" },
          { name: "SQL" },
        ],
      }
    );

    // PROJECTS
    await session.run(
      `
      UNWIND $projects AS project
      CREATE (:Project {
        name: project.name,
        description: project.description
      })
      `,
      {
        projects: [
          {
            name: "E-commerce Platform",
            description: "Online shopping platform",
          },
          {
            name: "Chat Application",
            description: "Real-time messaging application",
          },
          {
            name: "Face Monitor",
            description: "Computer vision monitoring application",
          },
          {
            name: "Recommendation Engine",
            description: "Personalized recommendation system",
          },
          {
            name: "Task Management App",
            description: "Team task management platform",
          },
          {
            name: "Analytics Dashboard",
            description: "Business analytics dashboard",
          },
        ],
      }
    );

    // TECHNOLOGIES
    await session.run(
      `
      UNWIND $technologies AS technology
      CREATE (:Technology {
        name: technology.name
      })
      `,
      {
        technologies: [
          { name: "React" },
          { name: "Next.js" },
          { name: "Node.js" },
          { name: "Express" },
          { name: "PostgreSQL" },
          { name: "MongoDB" },
          { name: "TensorFlow" },
          { name: "Redis" },
        ],
      }
    );

    // DEVELOPER → SKILL
    await session.run(
      `
      UNWIND $relationships AS rel
      MATCH (d:Developer {name: rel.developer})
      MATCH (s:Skill {name: rel.skill})
      CREATE (d)-[:HAS_SKILL]->(s)
      `,
      {
        relationships: [
          { developer: "Alice", skill: "JavaScript" },
          { developer: "Alice", skill: "React" },
          { developer: "Alice", skill: "TypeScript" },

          { developer: "Bob", skill: "Node.js" },
          { developer: "Bob", skill: "SQL" },

          { developer: "Charlie", skill: "TypeScript" },
          { developer: "Charlie", skill: "Next.js" },

          { developer: "David", skill: "Python" },
          { developer: "David", skill: "Machine Learning" },

          { developer: "Emma", skill: "JavaScript" },
          { developer: "Emma", skill: "SQL" },
        ],
      }
    );

    // DEVELOPER → PROJECT
    await session.run(
      `
      UNWIND $relationships AS rel
      MATCH (d:Developer {name: rel.developer})
      MATCH (p:Project {name: rel.project})
      CREATE (d)-[:WORKED_ON]->(p)
      `,
      {
        relationships: [
          { developer: "Alice", project: "E-commerce Platform" },
          { developer: "Bob", project: "Chat Application" },
          { developer: "Charlie", project: "Task Management App" },
          { developer: "David", project: "Recommendation Engine" },
          { developer: "Emma", project: "Analytics Dashboard" },
        ],
      }
    );

    // SKILL → PROJECT
    // Each skill is connected only to the correct project.
    await session.run(
      `
      UNWIND $relationships AS rel
      MATCH (s:Skill {name: rel.skill})
      MATCH (p:Project {name: rel.project})
      CREATE (s)-[:USED_IN]->(p)
      `,
      {
        relationships: [
          // Alice
          { skill: "JavaScript", project: "E-commerce Platform" },
          { skill: "React", project: "E-commerce Platform" },
          { skill: "TypeScript", project: "E-commerce Platform" },

          // Bob
          { skill: "Node.js", project: "Chat Application" },
          { skill: "SQL", project: "Chat Application" },

          // Charlie
          { skill: "TypeScript", project: "Task Management App" },
          { skill: "Next.js", project: "Task Management App" },

          // David
          { skill: "Python", project: "Recommendation Engine" },
          { skill: "Machine Learning", project: "Recommendation Engine" },

          // Emma
          { skill: "JavaScript", project: "Analytics Dashboard" },
          { skill: "SQL", project: "Analytics Dashboard" },
        ],
      }
    );

    // PROJECT → TECHNOLOGY
    await session.run(
      `
      UNWIND $relationships AS rel
      MATCH (p:Project {name: rel.project})
      MATCH (t:Technology {name: rel.technology})
      CREATE (p)-[:USES]->(t)
      `,
      {
        relationships: [
          { project: "E-commerce Platform", technology: "Next.js" },
          { project: "E-commerce Platform", technology: "PostgreSQL" },

          { project: "Chat Application", technology: "Node.js" },
          { project: "Chat Application", technology: "Redis" },

          { project: "Task Management App", technology: "React" },
          { project: "Task Management App", technology: "MongoDB" },

          { project: "Recommendation Engine", technology: "Python" },
          { project: "Recommendation Engine", technology: "TensorFlow" },

          { project: "Analytics Dashboard", technology: "PostgreSQL" },
        ],
      }
    );

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Seeding failed:", error);
  } finally {
    await session.close();
    await driver.close();
  }
}

seed();