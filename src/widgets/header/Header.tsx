import { TopUtilityBar } from "./TopUtilityBar";
import { MainNav } from "./MainNav";

/**
 * Fixed top header: thin utility strip + main nav below.
 * Matches Style 43 + Style 44 from the Figma Headers component.
 */
export function Header(): JSX.Element {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-card">
      <TopUtilityBar />
      <div className="h-px bg-surface-line" />
      <MainNav />
    </header>
  );
}
