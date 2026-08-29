import { choices } from "../data";
import type { Game } from "../types";

interface GameChoicesProps {
  setGame: React.Dispatch<React.SetStateAction<Game>>;
}

export const GameChoices = ({ setGame }: GameChoicesProps) => {
  return (
    <div className="relative h-[300px] w-[320px] max-w-[90vw] sm:h-[360px] sm:w-[400px] lg:h-[430px] lg:w-[480px]">
      {/* Connecting lines */}
      <div className="absolute left-[80px] top-[105px] h-[145px] w-[10px] rotate-[-32deg] rounded-full bg-black/20 sm:left-[100px] sm:top-[125px] sm:h-[175px] sm:w-[12px] lg:left-[120px] lg:top-[150px] lg:h-[210px] lg:w-[16px]" />

      <div className="absolute right-[80px] top-[105px] h-[145px] w-[10px] rotate-[32deg] rounded-full bg-black/20 sm:right-[100px] sm:top-[125px] sm:h-[175px] sm:w-[12px] lg:right-[120px] lg:top-[150px] lg:h-[210px] lg:w-[16px]" />

      <div className="absolute left-1/2 top-[75px] h-[10px] w-[145px] -translate-x-1/2 rounded-full bg-black/20 sm:top-[90px] sm:h-[12px] sm:w-[175px] lg:top-[110px] lg:h-[16px] lg:w-[210px]" />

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
            className={`absolute flex h-32 w-32 cursor-pointer items-center justify-center rounded-full transition-transform duration-300 hover:scale-105 sm:h-36 sm:w-36 lg:h-45 lg:w-45 ${
              choice.name === "rock"
                ? "bottom-0 left-1/2 -translate-x-1/2 bg-red-500"
                : choice.name === "paper"
                  ? "left-0 top-4 bg-blue-500 sm:top-6 lg:top-8"
                  : "right-0 top-4 bg-yellow-500 sm:top-6 lg:top-8"
            }`}
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-lg shadow-gray-500 sm:h-28 sm:w-28 lg:h-34 lg:w-34">
              <img
                className="h-14 w-14 sm:h-16 sm:w-16 lg:h-18 lg:w-16"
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
