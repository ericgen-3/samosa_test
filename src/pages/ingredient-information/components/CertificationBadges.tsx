import Icon from '../../../components/AppIcon';
import { CertificationBadge } from '../types';

interface CertificationBadgesProps {
  badges: CertificationBadge[];
}

const CertificationBadges = ({ badges }: CertificationBadgesProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
          <Icon name="Award" size={20} className="text-success" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Quality Certifications</h2>
          <p className="text-sm text-muted-foreground">Verified compliance and standards</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg border border-border hover:shadow-warm-md transition-all duration-base"
          >
            <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
              <Icon name={badge.icon} size={24} className="text-success" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-semibold text-foreground">{badge.name}</p>
                {badge.verified && (
                  <Icon name="CheckCircle" size={14} className="text-success" />
                )}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {badge.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-start gap-3">
          <Icon name="Shield" size={18} className="text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Our Commitment to Quality</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              All certifications are regularly audited and verified by independent Kenyan food safety authorities. We maintain the highest standards in food preparation and handling.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificationBadges;