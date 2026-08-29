import type { Choice } from "../types";

export const gameLogic = (
  playerChoice: Choice,
  houseChoice: Choice,
): "Player" | "House" | "Draw" => {
  if (playerChoice.name === houseChoice.name) {
    return "Draw";
  }

  if (
    (playerChoice.name === "rock" && houseChoice.name === "scissors") ||
    (playerChoice.name === "scissors" && houseChoice.name === "paper") ||
    (playerChoice.name === "paper" && houseChoice.name === "rock")
  ) {
    return "Player";
  }

  return "House";
};
