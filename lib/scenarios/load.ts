import { cacheLife } from "next/cache";
import fs from "node:fs";
import path from "node:path";
import { Scenario, type Scenario as ScenarioType } from "./schema";

export type PublicScenario = {
  id: string;
  title: string;
  company: string;
  difficulty: ScenarioType["difficulty"];
  personaRole: string;
  statedProblem: string;
};

export function toPublicScenario(scenario: ScenarioType): PublicScenario {
  return {
    id: scenario.id,
    title: scenario.title,
    company: scenario.company,
    difficulty: scenario.difficulty,
    personaRole: scenario.persona.role,
    statedProblem: scenario.statedProblem,
  };
}

export async function loadScenarios(): Promise<ScenarioType[]> {
  "use cache";
  cacheLife("max");

  const dir = path.join(process.cwd(), "scenarios");
  let files: string[];
  try {
    files = fs.readdirSync(dir).filter((file) => file.endsWith(".json"));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Could not read scenarios directory (${dir}): ${message}`);
  }

  files.sort();

  return files.map((file) => {
    const filePath = path.join(dir, file);
    let raw: string;
    try {
      raw = fs.readFileSync(filePath, "utf8");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Could not read scenario file ${file}: ${message}`);
    }

    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Scenario file ${file} is not valid JSON: ${message}`);
    }

    const parsed = Scenario.safeParse(json);
    if (!parsed.success) {
      const details = parsed.error.issues
        .map((issue) => `${issue.path.join(".") || "(root)"}: ${issue.message}`)
        .join("; ");
      throw new Error(`Invalid scenario ${file}: ${details}`);
    }

    const expectedId = path.basename(file, ".json");
    if (parsed.data.id !== expectedId) {
      throw new Error(
        `Scenario file ${file} has id "${parsed.data.id}" but the file name requires "${expectedId}"`,
      );
    }

    return parsed.data;
  });
}
