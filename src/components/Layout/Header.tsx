import { Menu } from 'lucide-react';
import { Calendar } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="bg-card shadow-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <button
              onClick={onMenuClick}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <Menu className="w-6 h-6 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              <Calendar className="w-7 h-7 text-primary" />
              <span className="text-xl font-bold text-foreground hidden sm:inline">ProConnect</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
