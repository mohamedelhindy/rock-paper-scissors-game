import { ChoicesShow } from "./components/ChoicesShow";
import { Header } from "./components/Header";
import { RulesButton } from "./components/RulesButton";

export const App = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(at_top,hsl(214,47%,23%),hsl(237,49%,15%))] px-4 pt-7">
      <Header />

      <section className="flex min-h-[540px] items-center justify-center">
        <ChoicesShow />
      </section>

      <RulesButton />
    </main>
  );
};
