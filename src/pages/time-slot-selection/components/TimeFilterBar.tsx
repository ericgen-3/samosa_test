import { TimeFilter } from '../types';

interface TimeFilterBarProps {
  filters: TimeFilter[];
  activeFilter: string;
  onFilterChange: (filterId: string) => void;
}

const TimeFilterBar = ({ filters, activeFilter, onFilterChange }: TimeFilterBarProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center gap-2 overflow-x-auto">
        <span className="text-sm font-medium text-muted-foreground whitespace-nowrap mr-2">
          Filter by:
        </span>
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`
              px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap
              transition-all duration-base
              ${activeFilter === filter.id
                ? 'bg-primary text-primary-foreground shadow-warm-md'
                : 'bg-muted text-foreground hover:bg-muted/80'
              }
            `}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeFilterBar;