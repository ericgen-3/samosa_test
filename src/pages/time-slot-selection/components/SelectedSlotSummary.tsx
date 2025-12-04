import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { SelectedSlotInfo } from '../types';

interface SelectedSlotSummaryProps {
  selectedInfo: SelectedSlotInfo;
  onConfirm: () => void;
}

const SelectedSlotSummary = ({ selectedInfo, onConfirm }: SelectedSlotSummaryProps) => {
  const { slot, method, date } = selectedInfo;

  if (!slot) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="text-center py-8">
          <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-foreground font-medium mb-2">No slot selected</p>
          <p className="text-sm text-muted-foreground">
            Please select a time slot to continue
          </p>
        </div>
      </div>
    );
  }

  const formatDate = (dateObj: Date): string => {
    return dateObj.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
          <Icon name="CheckCircle" size={20} className="text-success" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Slot Selected</h3>
          <p className="text-sm text-muted-foreground">Review your booking details</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
          <Icon name="Calendar" size={20} className="text-primary mt-0.5" />
          <div className="flex-1">
            <div className="text-sm font-medium text-muted-foreground mb-1">Date</div>
            <div className="text-base font-semibold text-foreground">{formatDate(date)}</div>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
          <Icon name="Clock" size={20} className="text-primary mt-0.5" />
          <div className="flex-1">
            <div className="text-sm font-medium text-muted-foreground mb-1">Time Slot</div>
            <div className="text-base font-semibold text-foreground">
              {slot.startTime} - {slot.endTime}
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
          <Icon name={method.icon} size={20} className="text-primary mt-0.5" />
          <div className="flex-1">
            <div className="text-sm font-medium text-muted-foreground mb-1">Method</div>
            <div className="text-base font-semibold text-foreground capitalize">
              {method.type}
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 bg-primary/10 rounded-lg border border-primary/20">
          <Icon name="Info" size={20} className="text-primary mt-0.5" />
          <div className="flex-1">
            <div className="text-sm font-medium text-foreground mb-1">Estimated Time</div>
            <div className="text-sm text-muted-foreground">{method.estimatedTime}</div>
          </div>
        </div>
      </div>

      <Button
        variant="default"
        fullWidth
        iconName="ArrowRight"
        iconPosition="right"
        onClick={onConfirm}
        className="mt-6"
      >
        Confirm Time Slot
      </Button>
    </div>
  );
};

export default SelectedSlotSummary;