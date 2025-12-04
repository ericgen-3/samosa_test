import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

interface ContextualProductAccessProps {
  variant?: 'link' | 'button';
  className?: string;
}

const ContextualProductAccess = ({ 
  variant = 'link',
  className = '' 
}: ContextualProductAccessProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  if (variant === 'link') {
    return (
      <>
        <Link
          to="/ingredient-information"
          className={`
            inline-flex items-center gap-2 text-sm font-medium
            text-primary hover:text-primary/80
            transition-colors duration-base
            ${className}
          `}
        >
          <Icon name="Info" size={16} />
          <span>View Ingredients</span>
          <Icon name="ChevronRight" size={14} />
        </Link>
      </>
    );
  }

  return (
    <>
      <button
        onClick={handleOpenModal}
        className={`
          inline-flex items-center gap-2 px-4 py-2 rounded-lg
          bg-muted hover:bg-muted/80 text-foreground
          text-sm font-medium
          transition-all duration-base
          hover:shadow-warm-md
          ${className}
        `}
      >
        <Icon name="Info" size={16} />
        <span>Ingredient Details</span>
      </button>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 bg-foreground/50 z-200 flex items-center justify-center p-4"
          onClick={handleCloseModal}
        >
          {/* Modal Content */}
          <div 
            className="bg-card rounded-lg shadow-warm-lg max-w-2xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon name="Info" size={20} className="text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    Ingredient Information
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Complete transparency for our samosas
                  </p>
                </div>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-2 rounded-lg hover:bg-muted transition-colors duration-base"
                aria-label="Close modal"
              >
                <Icon name="X" size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              <div className="space-y-6">
                {/* Quick Link to Full Page */}
                <div className="bg-muted/50 rounded-lg p-4 border border-border">
                  <div className="flex items-start gap-3">
                    <Icon name="ExternalLink" size={20} className="text-primary mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-foreground mb-2">
                        For complete ingredient details, allergen information, and sourcing transparency:
                      </p>
                      <Link
                        to="/ingredient-information"
                        onClick={handleCloseModal}
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-base"
                      >
                        <span>View Full Ingredient Page</span>
                        <Icon name="ArrowRight" size={14} />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Quick Preview Content */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Quick Overview</h3>
                  
                  <div className="grid gap-4">
                    <div className="flex items-start gap-3 p-3 bg-success/10 rounded-lg border border-success/20">
                      <Icon name="CheckCircle" size={20} className="text-success mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">100% Natural Ingredients</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          No artificial preservatives or additives
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <Icon name="Leaf" size={20} className="text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Locally Sourced</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Fresh ingredients from Nairobi suppliers
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-warning/10 rounded-lg border border-warning/20">
                      <Icon name="AlertCircle" size={20} className="text-warning mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Allergen Information</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Contains wheat, may contain traces of nuts
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
              <button
                onClick={handleCloseModal}
                className="px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 text-foreground text-sm font-medium transition-all duration-base"
              >
                Close
              </button>
              <Link
                to="/ingredient-information"
                onClick={handleCloseModal}
                className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium transition-all duration-base shadow-warm-md"
              >
                View Full Details
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ContextualProductAccess;