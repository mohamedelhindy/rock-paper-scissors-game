export const GameResult = () => {
  return (
    <div
      className={`flex h-full w-full cursor-pointer items-center justify-center rounded-full transition-transform`}
    >
      <div className="flex h-34 w-34 items-center justify-center rounded-full bg-white shadow-lg shadow-gray-500 duration-300 hover:scale-105">
        <img className="w-16 h-18" src="" alt={` choice`} />
      </div>

      <div>
        <h2>You win</h2>
        <button>Try Again</button>
      </div>

      <div className="flex h-34 w-34 items-center justify-center rounded-full bg-white shadow-lg shadow-gray-500 duration-300 hover:scale-105">
        <img className="w-16 h-18" src="" alt={` choice`} />
      </div>
    </div>
  );
};
