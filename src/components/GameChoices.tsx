import { choices } from "../data";
import type { Game } from "../types";

interface GameChoicesProps {
  setGame: React.Dispatch<React.SetStateAction<Game>>;
}

export const GameChoices = ({ setGame }: GameChoicesProps) => {
  return (
    <div className="relative h-[430px] w-[480px] max-w-[90vw]">
      {/* Connecting lines */}
      <div className="absolute left-[120px] top-[150px] h-[210px] w-[16px] rotate-[-32deg] rounded-full bg-black/20" />

      <div className="absolute right-[120px] top-[150px] h-[210px] w-[16px] rotate-[32deg] rounded-full bg-black/20" />

      <div className="absolute left-1/2 top-[110px] h-[16px] w-[210px] -translate-x-1/2 rounded-full bg-black/20" />

      {choices.map((choice) => {
        return (
          <div
            onClick={() =>
              setGame((prev) => ({
                ...prev,
                playerChoice: choice,
              }))
            }
            key={choice.id}
            className={`absolute flex h-45 w-45 cursor-pointer items-center justify-center rounded-full transition-transform duration-300 hover:scale-105 ${
              choice.name === "rock"
                ? "bottom-0 left-1/2 -translate-x-1/2 bg-red-500"
                : choice.name === "paper"
                  ? "left-0 top-8 bg-blue-500"
                  : "right-0 top-8 bg-yellow-500"
            }`}
          >
            <div className="flex h-34 w-34 items-center justify-center rounded-full bg-white shadow-lg shadow-gray-500">
              <img
                className="w-16 h-18"
                src={choice.logo}
                alt={`${choice.name} choice`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
