import { GameChoices } from "./components/GameChoices";
import { Header } from "./components/Header";

export const App = () => {
  return (
    <main className="p-8 min-h-screen bg-[radial-gradient(at_top,hsl(214,47%,23%),hsl(237,49%,15%))]">
      <Header />
      <GameChoices />
    </main>
  );
};
