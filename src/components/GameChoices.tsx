import { choices } from "../data";

export const GameChoices = () => {
  return (
    <div className="flex justify-center gap-8 ">
      {choices.map((choice) => {
        return (
          <div
            className={`flex items-center justify-center w-34 h-34 rounded-full hover:scale-97 transition-transform duration-300
              ${choice.name === "rock" ? "bg-red-500" : choice.name === "paper" ? "bg-blue-500" : "bg-yellow-500"}`}
          >
            <div className="flex items-center justify-center w-26 h-26 rounded-full bg-white border-shadow-lg shadow-gray-500">
              <img src={choice.logo} alt={`${choice.name} choice`} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
