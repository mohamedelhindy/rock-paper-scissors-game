export const Header = () => {
  return (
    <header className="mx-auto flex h-fit w-full max-w-3xl items-center justify-between rounded-2xl border-2 border-gray-500 px-7 py-5">
      <img
        className="w-auto h-28"
        src="../public/assets/images/logo.svg"
        alt="game-logo"
      />

      <div className="flex flex-col items-center justify-center rounded-lg bg-white py-4 px-12">
        <p className="text-[14px] font-medium tracking-wide text-blue-500">
          SCORE
        </p>

        <p className="text-6xl leading-none text-gray-500">0</p>
      </div>
    </header>
  );
};
