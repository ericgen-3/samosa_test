import Icon from '../../../components/AppIcon';
import { AssemblyStep } from '../types';

interface AssemblyInstructionsProps {
  steps: AssemblyStep[];
}

const AssemblyInstructions = ({ steps }: AssemblyInstructionsProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="ClipboardList" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Assembly Instructions</h2>
          <p className="text-sm text-muted-foreground">Gluten-free preparation method</p>
        </div>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold font-mono">
                {step.stepNumber}
              </div>
              {index < steps.length - 1 && (
                <div className="w-0.5 flex-1 bg-border mt-2" />
              )}
            </div>

            <div className="flex-1 pb-6">
              <div className="flex items-center gap-2 mb-2">
                <Icon name={step.icon} size={18} className="text-primary" />
                <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-start gap-3 p-4 bg-success/10 rounded-lg border border-success/20">
          <Icon name="CheckCircle" size={20} className="text-success mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">Gluten-Free Certified</p>
            <p className="text-xs text-muted-foreground mt-1">
              Our preparation process follows strict gluten-free protocols to ensure safety for customers with celiac disease or gluten sensitivity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssemblyInstructions;