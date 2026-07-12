import { Person, CompatibilityResult, Genotype, BloodGroup } from "./types";

export const getGenotypeCompatibility = (
  user: Genotype,
  partner: Genotype
): CompatibilityResult["genotype"] => {
  const combination = [user, partner].sort().join("+");

  switch (combination) {
    case "AA+AA":
      return {
        level: "Safe",
        message:
          "Excellent! You are both AA, your children will also be AA. There is no risk of sickle cell disease.",
        pidginMessage:
          "This one sweet o! Both of una na AA, so una pikin go dey AA too. No fear of sickle cell for una children.",
        score: 100,
      };
    case "AA+AS":
      return {
        level: "Safe",
        message:
          "Good compatibility. There's a 50% chance your children will be AA and 50% chance they will be AS. There is no risk of sickle cell disease.",
        pidginMessage:
          "Una combination good. E get 50% chance say una pikin go be AA and 50% chance say e go be AS. No risk of sickle cell at all.",
        score: 80,
      };
    case "AA+AC":
      return {
        level: "Safe",
        message:
          "Good compatibility. There is a 50% chance your children will be AA and 50% chance they will be AC. There is no risk of sickle cell disease.",
        pidginMessage:
          "Una combination good. E get 50% chance say una pikin go be AA and 50% chance say e go be AC. No risk of sickle cell at all.",
        score: 80,
      };
    case "AA+SS":
      return {
        level: "Safe",
        message:
          "You are compatible. All your children will have the AS genotype. They will be carriers but will not have sickle cell disease.",
        pidginMessage:
          "Una fit marry. All una children go get AS genotype. Dem go be carriers but dem no go get sickle cell disease.",
        score: 75,
      };
    case "AS+AS":
      return {
        level: "High-Risk",
        message:
          "This combination is risky. There is a 25% (1 in 4) chance of having a child with sickle cell disease (SS), 50% chance of AS (carrier), and 25% chance of AA.",
        pidginMessage:
          "This combination get as e be o. E get 25% (1 in 4) chance say una pikin fit get sickle cell disease (SS), 50% chance of AS (carrier), and 25% chance of AA.",
        score: 25,
      };
    case "AS+AC":
        return {
            level: "High-Risk",
            message: "This combination is risky. There is a 25% (1 in 4) chance of having a child with Haemoglobin C disease (SC), which is a variant of sickle cell disease.",
            pidginMessage: "This combination get as e be o. E get 25% (1 in 4) chance say una pikin fit get Haemoglobin C disease (SC), wey be like sickle cell disease.",
            score: 25,
        }
    case "AS+SS":
      return {
        level: "High-Risk",
        message:
          "This is a high-risk combination. There is a 50% (1 in 2) chance of having a child with sickle cell disease (SS) and 50% chance of a child being a carrier (AS).",
        pidginMessage:
          "This one na high-risk combination o. E get 50% (1 in 2) chance say una pikin fit get sickle cell disease (SS) and 50% chance say una pikin go be carrier (AS).",
        score: 10,
      };
    case "AC+SS":
        return {
            level: "High-Risk",
            message: "This is a high-risk combination. There is a 50% (1 in 2) chance of having a child with Haemoglobin C disease (SC) and 50% chance of a child being a carrier (AS).",
            pidginMessage: "This one na high-risk combination o. E get 50% (1 in 2) chance say una pikin fit get Haemoglobin C disease (SC) and 50% chance say una pikin go be carrier (AS).",
            score: 10,
        }
    case "AC+AC":
        return {
            level: "High-Risk",
            message: "This combination is risky. There is a 25% (1 in 4) chance of having a child with Haemoglobin C disease (CC), 50% chance of AC (carrier), and 25% chance of AA.",
            pidginMessage: "This combination get as e be o. E get 25% (1 in 4) chance say una pikin fit get Haemoglobin C disease (CC), 50% chance of AC (carrier), and 25% chance of AA.",
            score: 30,
        }
    case "SS+SS":
      return {
        level: "High-Risk",
        message:
          "This is a very high-risk combination. All of your children will have sickle cell disease (SS).",
        pidginMessage:
          "Na very high-risk combination be this. All una children go get sickle cell disease (SS).",
        score: 0,
      };
    default:
        // for SS+AC
        if (combination.includes('SS') && combination.includes('AC')) {
            return {
                level: "High-Risk",
                message: "This is a high-risk combination. There is a 50% (1 in 2) chance of having a child with Haemoglobin C disease (SC) and 50% chance of a child being a carrier (AS).",
                pidginMessage: "This one na high-risk combination o. E get 50% (1 in 2) chance say una pikin fit get Haemoglobin C disease (SC) and 50% chance say una pikin go be carrier (AS).",
                score: 10,
            }
        }
      return {
        level: "Caution",
        message: "We're not sure about this combination. Please check with a doctor or genetic counsellor for guidance.",
        pidginMessage: "We no sure for this combination. Abeg, make una see doctor or genetic counsellor for proper advice.",
        score: 50,
      };
  }
};

export const getBloodCompatibility = (
  user: Person,
  partner: Person
): CompatibilityResult["blood"] => {
  const canDonateTo = (donor: BloodGroup, recipient: BloodGroup): boolean => {
    if (donor === "O") return true;
    if (donor === "A" && (recipient === "A" || recipient === "AB")) return true;
    if (donor === "B" && (recipient === "B" || recipient === "AB")) return true;
    if (donor === "AB" && recipient === "AB") return true;
    return false;
  };

  const userCanDonate = canDonateTo(user.bloodGroup, partner.bloodGroup);
  const partnerCanDonate = canDonateTo(partner.bloodGroup, user.bloodGroup);

  if (user.bloodGroup === partner.bloodGroup) {
    return {
      compatible: true,
      message: `You both have the same blood group (${user.bloodGroup}). You can both donate blood to each other.`,
    };
  }
  
  let message = "";
  if(userCanDonate && partnerCanDonate) {
    message = `You can both donate blood to each other.`
  } else if (userCanDonate) {
    message = `You (${user.bloodGroup}) can donate to your partner (${partner.bloodGroup}), but your partner cannot donate to you.`;
  } else if (partnerCanDonate) {
    message = `Your partner (${partner.bloodGroup}) can donate to you (${user.bloodGroup}), but you cannot donate to your partner.`;
  } else {
    message = `Neither of you can donate blood to each other in a direct transfusion.`
  }

  // Universal donor/recipient callouts
  if (user.bloodGroup === "O") message += " As a universal donor, you can give blood to any group."
  if (partner.bloodGroup === "O") message += " As a universal donor, your partner can give blood to any group."
  if (user.bloodGroup === "AB") message += " As a universal recipient, you can receive blood from any group."
  if (partner.bloodGroup === "AB") message += " As a universal recipient, your partner can receive blood from any group."

  return {
    compatible: userCanDonate || partnerCanDonate,
    message: message.trim(),
  };
};