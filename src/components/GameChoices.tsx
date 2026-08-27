import { choices } from "../data";

export const GameChoices = () => {
  return (
    <div className="flex justify-center gap-8">
      {choices.map((choice) => {
        return (
          <div key={choice.id} className={`${choice.color}`}>
            <img
              className="bg-white"
              src={choice.logo}
              alt={`${choice.name} choice`}
            />
          </div>
        );
      })}
    </div>
  );
};
