import { useState } from "react";
import { GameChoices } from "./components/GameChoices";
import { Header } from "./components/Header";
import { RulesButton } from "./components/RulesButton";

export const App = () => {
  const [game, setGame] = useState({
    playerChoice: null,
    houseChoice: null,
  });

  const [gameStarted, setGameStarted] = useState(false);

  const onClickGameStart = () => setGameStarted(true);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(at_top,hsl(214,47%,23%),hsl(237,49%,15%))] px-4 pt-7">
      <Header />

      {gameStarted == true ? (
        <section>
          <div></div>
        </section>
      ) : (
        <section className={`flex min-h-[540px] items-center justify-center`}>
          <GameChoices clicked={onClickGameStart} />
        </section>
      )}

      <RulesButton />
    </main>
  );
};
