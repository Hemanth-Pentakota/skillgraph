# SkillGraph

SkillGraph is a graph-powered developer explorer that shows the relationships between developers, skills, projects, and technologies.

The application uses **CognoDB** as the graph database and the official **Neo4j JavaScript driver** to query the graph.

## Live Demo

https://skillgraph-sandy.vercel.app/

## GitHub Repository

https://github.com/Hemanth-Pentakota/skillgraph

---

## Features

- Explore developers
- View developer skills
- View projects worked on
- View technologies used
- Explore relationships through an interactive knowledge graph
- Multi-hop graph traversal using Cypher
- Graph data stored in CognoDB
- Parameterized database queries
- Responsive web interface
- Loading and error states

---

## Why a Graph Database?

The main purpose of SkillGraph is to explore relationships between developers, skills, projects, and technologies.

A relational database could store these entities using multiple tables and foreign keys. However, questions involving several relationships would require multiple joins.

With a graph database, these relationships can be represented naturally:

Developer → Skill → Project → Technology

For example, SkillGraph can answer:

> Which projects has a developer worked on that use technologies related to their skills?

This type of multi-hop relationship traversal is natural in a graph database and is one of the main reasons CognoDB is used for this application.

---

## Data Model

The graph contains four main node types:

- `Developer`
- `Skill`
- `Project`
- `Technology`

Relationships:

```text
Developer
    │
    │ HAS_SKILL
    ▼
  Skill
    │
    │ USED_IN
    ▼
 Project
    │
    │ USES
    ▼
Technology

## Demo Video
[Watch the SkillGraph Demo]https://drive.google.com/file/d/15ONUKFtzt-uR7yYZkJc0E5IwCRxpNroz/view?usp=sharing
