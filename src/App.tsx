import { GameChoices } from "./components/GameChoices";
import { Header } from "./components/Header";
import { RulesModal } from "./components/RulesModal";

export const App = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(at_top,hsl(214,47%,23%),hsl(237,49%,15%))] px-4 pt-7">
      <Header />

      <section className="flex min-h-[540px] items-center justify-center">
        <GameChoices />
      </section>

      <RulesModal />
    </main>
  );
};
