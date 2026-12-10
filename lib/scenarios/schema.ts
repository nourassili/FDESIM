import { z } from "zod";

export const Fact = z.object({
  id: z.string().min(1),
  fact: z.string().min(1),
  unlockIf: z.string().min(1),
  importance: z.enum(["critical", "useful", "minor"]),
});

export const Scenario = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  company: z.string().min(1),
  difficulty: z.enum(["easy", "medium", "hard"]),
  persona: z.object({
    name: z.string().min(1),
    role: z.string().min(1),
    personality: z.string().min(1),
    speakingStyle: z.string().min(1),
  }),
  opening: z.string().min(1),
  statedProblem: z.string().min(1),
  realProblem: z.string().min(1),
  facts: z
    .array(Fact)
    .min(5)
    .max(7)
    .refine((facts) => new Set(facts.map((fact) => fact.id)).size === facts.length, {
      message: "Fact ids must be unique",
    })
    .refine((facts) => facts.filter((fact) => fact.importance === "critical").length >= 2, {
      message: "At least two facts must be critical",
    }),
  curveball: z.object({
    trigger: z.string().min(1),
    message: z.string().min(1),
    newConstraint: z.string().min(1),
  }),
  exec: z.object({
    name: z.string().min(1),
    role: z.string().min(1),
    caresAbout: z.array(z.string().min(1)).min(1),
  }),
  idealApproach: z.string().min(1),
});

export type Fact = z.infer<typeof Fact>;
export type Scenario = z.infer<typeof Scenario>;
