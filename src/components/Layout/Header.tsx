import ThemeToggle from "../ThemeToggle";

const Header = () => {
  return (
    <header className="w-full h-[72px] flex text-text-color justify-between items-center border-b border-border-color px-4">
      <a href="/" className="text-2xl" style={{letterSpacing: 2}}>
        snappoll
      </a>
      <div>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
