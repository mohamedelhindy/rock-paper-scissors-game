import type { Game } from "../types";

interface GameResultProps {
  pickedChoice: Game;
}

export const GameResult = ({ pickedChoice }: GameResultProps) => {
  return (
    <div className="grid w-full max-w-6xl grid-cols-2 items-center justify-items-center gap-x-4 gap-y-10 px-4 sm:gap-x-8 sm:px-8 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-0 lg:px-6">
      <div className="flex flex-col items-center gap-6 sm:gap-8 lg:gap-10">
        <h3 className="text-base font-bold tracking-[2px] text-white sm:text-lg sm:tracking-[3px] lg:text-xl">
          YOU PICKED
        </h3>

        <div
          className={`flex h-44 w-44 flex-col items-center justify-center rounded-full bg-white shadow-2xl duration-300 hover:scale-105 sm:h-52 sm:w-52 lg:h-72 lg:w-72
      ${
        pickedChoice.playerChoice.name === "rock"
          ? "border-[18px] border-red-500 sm:border-[20px] lg:border-[24px]"
          : pickedChoice.playerChoice.name === "paper"
            ? "border-[18px] border-blue-500 sm:border-[20px] lg:border-[24px]"
            : "border-[18px] border-yellow-500 sm:border-[20px] lg:border-[24px]"
      }`}
        >
          <img
            className="h-16 w-16 sm:h-20 sm:w-20 lg:h-28 lg:w-28"
            src={pickedChoice.playerChoice.logo}
            alt="player choice"
          />
        </div>
      </div>

      {/* TODO: gameLogic will be used here to determine the whether the case is winning, losing or draw */}
      <div className="order-3 col-span-2 flex flex-col items-center justify-center gap-4 sm:gap-6 lg:order-none lg:col-span-1">
        <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-6xl">
          You win
        </h2>

        <button className="w-44 rounded-lg bg-white px-5 py-3 text-xs font-bold tracking-[2px] text-slate-700 shadow-lg transition-all duration-200 hover:scale-105 hover:bg-slate-100 sm:w-52 sm:px-6 sm:py-4 sm:text-sm sm:tracking-[3px]">
          Try Again
        </button>
      </div>
      <div className="flex flex-col items-center gap-6 sm:gap-8 lg:gap-10">
        <h3 className="text-base font-bold tracking-[2px] text-white sm:text-lg sm:tracking-[3px] lg:text-xl">
          THE HOUSE PICKED
        </h3>

        {pickedChoice.houseChoice === null ? (
          <div className="flex h-44 w-44 items-center justify-center rounded-full bg-slate-900/40 shadow-inner sm:h-52 sm:w-52 lg:h-72 lg:w-72"></div>
        ) : (
          <div
            className={`flex h-44 w-44 items-center justify-center rounded-full bg-white shadow-2xl duration-300 hover:scale-105 sm:h-52 sm:w-52 lg:h-72 lg:w-72
      ${
        pickedChoice.houseChoice.name === "rock"
          ? "border-[18px] border-red-500 sm:border-[20px] lg:border-[24px]"
          : pickedChoice.houseChoice.name === "paper"
            ? "border-[18px] border-blue-500 sm:border-[20px] lg:border-[24px]"
            : "border-[18px] border-yellow-500 sm:border-[20px] lg:border-[24px]"
      }`}
          >
            <img
              className="h-16 w-16 sm:h-20 sm:w-20 lg:h-28 lg:w-28"
              src={pickedChoice.houseChoice.logo}
              alt="house choice"
            />
          </div>
        )}
      </div>
    </div>
  );
};
