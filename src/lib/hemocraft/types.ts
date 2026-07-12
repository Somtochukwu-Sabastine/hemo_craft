export const bloodGroups = ["A", "B", "AB", "O"] as const;
export const genotypes = ["AA", "AS", "SS", "AC"] as const;

export type BloodGroup = typeof bloodGroups[number];
export type Genotype = typeof genotypes[number];

export type Person = {
  bloodGroup: BloodGroup;
  genotype: Genotype;
};

export type CompatibilityResult = {
  genotype: {
    level: "Safe" | "Caution" | "High-Risk";
    message: string;
    pidginMessage: string;
    score: number;
  };
  blood: {
    compatible: boolean;
    message: string;
  };
};
