export const Header = () => {
  return (
    <div className="flex p-6 border-2 justify-between border-gray-500 rounded-2xl w-[30%]  mx-auto">
      <img src="../public/assets/images/logo.svg" alt="game-logo" />

      <div className="bg-white rounded-lg px-9 py-2 flex flex-col items-center justify-center">
        <p className="text-[14px] text-blue-500">SCORE</p>
        <p className="text-6xl text-gray-500">0</p>
      </div>
    </div>
  );
};
