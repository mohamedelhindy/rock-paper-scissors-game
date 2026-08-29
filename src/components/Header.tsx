import { useEffect } from "react";
import type { Game } from "../types";
import { gameLogic } from "../utils/gameLogic";

interface HeaderProps {
  score: number;
  setScore: (newScore: number) => void;
  pickedChoice: Game;
}

export const Header = ({ score, setScore, pickedChoice }: HeaderProps) => {
  const result =
    pickedChoice.playerChoice !== null && pickedChoice.houseChoice !== null
      ? gameLogic(pickedChoice.playerChoice, pickedChoice.houseChoice)
      : null;

  useEffect(() => {
    if (result === "Player") {
      setScore(score + 1);
    } else if (score > 0 && result === "House") {
      setScore(score - 1);
    }
  }, [result]);

  return (
    <header className="mx-auto flex h-fit w-full max-w-3xl items-center justify-between rounded-xl border-2 border-gray-500 px-4 py-3 sm:rounded-2xl sm:px-7 sm:py-5">
      <img
        className="h-16 w-auto sm:h-28 lg:h-32"
        src="../assets/images/logo.svg"
        alt="game-logo"
      />

      <div className="flex h-16 w-20 flex-col items-center justify-center rounded-lg bg-white sm:h-28 sm:w-auto sm:px-8 md:px-12 lg:h-32 lg:px-14">
        <p className="text-[10px] font-medium tracking-wide text-blue-500 sm:text-[14px]">
          SCORE
        </p>

        <p className="text-4xl leading-none text-gray-500 sm:text-6xl">
          {score}
        </p>
      </div>
    </header>
  );
};
