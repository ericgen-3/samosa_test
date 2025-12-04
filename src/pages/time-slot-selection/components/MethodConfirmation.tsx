import Icon from '../../../components/AppIcon';
import { MethodInfo } from '../types';

interface MethodConfirmationProps {
  method: MethodInfo;
}

const MethodConfirmation = ({ method }: MethodConfirmationProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name={method.icon} size={24} className="text-primary" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">
            Selected Method
          </div>
          <div className="text-lg font-semibold text-foreground capitalize">
            {method.type}
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={16} />
          <span>Estimated time: {method.estimatedTime}</span>
        </div>
      </div>
    </div>
  );
};

export default MethodConfirmation;