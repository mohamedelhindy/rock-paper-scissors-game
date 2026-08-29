import type { Game } from "../types";
import { gameLogic } from "../utils/gameLogic";

interface GameResultProps {
  pickedChoice: Game;
  tryAgainClicked: React.Dispatch<React.SetStateAction<Game>>;
}

export const GameResult = ({
  pickedChoice,
  tryAgainClicked,
}: GameResultProps) => {
  if (pickedChoice.playerChoice === null) {
    return null;
  }

  const result =
    pickedChoice.playerChoice !== null && pickedChoice.houseChoice !== null
      ? gameLogic(pickedChoice.playerChoice, pickedChoice.houseChoice)
      : null;

  return (
    <div className="grid w-full max-w-6xl grid-cols-2 items-center justify-items-center gap-x-3 gap-y-8 px-3 sm:gap-x-8 sm:gap-y-10 sm:px-8 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-0 lg:px-6">
      <div className="flex flex-col items-center gap-5 sm:gap-8 lg:gap-10">
        <h3 className="text-xs font-bold tracking-[1.5px] text-white sm:text-lg sm:tracking-[3px] lg:text-xl">
          YOU PICKED
        </h3>

        <div
          className={`flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white shadow-2xl duration-300 hover:scale-105 sm:h-52 sm:w-52 lg:h-72 lg:w-72
      ${
        pickedChoice.playerChoice.name === "rock"
          ? "border-[14px] border-red-500 sm:border-[20px] lg:border-[24px]"
          : pickedChoice.playerChoice.name === "paper"
            ? "border-[14px] border-blue-500 sm:border-[20px] lg:border-[24px]"
            : "border-[14px] border-yellow-500 sm:border-[20px] lg:border-[24px]"
      }`}
        >
          <img
            className="h-12 w-12 sm:h-20 sm:w-20 lg:h-28 lg:w-28"
            src={pickedChoice.playerChoice.logo}
            alt="player choice"
          />
        </div>
      </div>

      <div className="order-3 col-span-2 flex flex-col items-center justify-center gap-3 sm:gap-5 lg:order-none lg:col-span-1">
        {result === "Player" ? (
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-6xl">
            You win
          </h2>
        ) : result === "House" ? (
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-6xl">
            You lose
          </h2>
        ) : (
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-6xl">
            Draw
          </h2>
        )}

        <button
          onClick={() =>
            tryAgainClicked({ playerChoice: null, houseChoice: null })
          }
          className="w-36 cursor-pointer rounded-lg bg-white px-4 py-3 text-[11px] font-bold tracking-[2px] text-slate-700 shadow-lg transition-all duration-200 hover:scale-105 hover:bg-slate-100 sm:w-52 sm:px-6 sm:py-4 sm:text-sm sm:tracking-[3px]"
        >
          Try Again
        </button>
      </div>

      <div className="flex flex-col items-center gap-5 sm:gap-8 lg:gap-10">
        <h3 className="text-xs font-bold tracking-[1.5px] text-white sm:text-lg sm:tracking-[3px] lg:text-xl">
          THE HOUSE PICKED
        </h3>

        {pickedChoice.houseChoice === null ? (
          <div className="flex h-36 w-36 items-center justify-center rounded-full bg-slate-900/40 shadow-inner sm:h-52 sm:w-52 lg:h-72 lg:w-72"></div>
        ) : (
          <div
            className={`flex h-36 w-36 items-center justify-center rounded-full bg-white shadow-2xl duration-300 hover:scale-105 sm:h-52 sm:w-52 lg:h-72 lg:w-72
      ${
        pickedChoice.houseChoice.name === "rock"
          ? "border-[14px] border-red-500 sm:border-[20px] lg:border-[24px]"
          : pickedChoice.houseChoice.name === "paper"
            ? "border-[14px] border-blue-500 sm:border-[20px] lg:border-[24px]"
            : "border-[14px] border-yellow-500 sm:border-[20px] lg:border-[24px]"
      }`}
          >
            <img
              className="h-12 w-12 sm:h-20 sm:w-20 lg:h-28 lg:w-28"
              src={pickedChoice.houseChoice.logo}
              alt="house choice"
            />
          </div>
        )}
      </div>
    </div>
  );
};
