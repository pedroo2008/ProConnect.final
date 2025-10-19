import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  icon: LucideIcon;
  label: string;
  bgColor?: string;
  onClick?: () => void;
}

const CategoryCard = ({ icon: Icon, label, bgColor = 'bg-accent', onClick }: CategoryCardProps) => {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-3 p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
    >
      <div className={cn("p-4 rounded-lg", bgColor)}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <span className="text-sm font-medium text-foreground text-center">{label}</span>
    </button>
  );
};

export default CategoryCard;
