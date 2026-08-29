import { useEffect, useState } from "react";
import { GameChoices } from "./components/GameChoices";
import { Header } from "./components/Header";
import { RulesButton } from "./components/RulesButton";
import type { Game } from "./types";
import { GameResult } from "./components/GameResult";
import { choices } from "./data";

export const App = () => {
  const [game, setGame] = useState<Game>({
    playerChoice: null,
    houseChoice: null,
  });

  const [count, setCount] = useState(0);

  const gameStarted = (): boolean => game.playerChoice !== null;

  useEffect(() => {
    if (gameStarted()) {
      const houseRandomChoice =
        choices[Math.floor(Math.random() * choices.length)];

      setGame((prev) => ({
        ...prev,
        houseChoice: houseRandomChoice,
      }));
    }
  }, [game.playerChoice]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(at_top,hsl(214,47%,23%),hsl(237,49%,15%))] px-4 pt-7">
      <Header score={count} setScore={setCount} pickedChoice={game} />

      <section className={`flex min-h-[540px] items-center justify-center`}>
        {gameStarted() === true ? (
          <GameResult pickedChoice={game} tryAgainClicked={setGame} />
        ) : (
          <GameChoices setGame={setGame} />
        )}
      </section>

      <RulesButton />
    </main>
  );
};
