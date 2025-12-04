import Icon from '../../../components/AppIcon';
import { LocationDetails } from '../types';

interface LocationInfoProps {
  location: LocationDetails;
}

const LocationInfo = ({ location }: LocationInfoProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon 
            name={location.type === 'pickup' ? 'MapPin' : 'Truck'} 
            size={20} 
            className="text-primary" 
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            {location.type === 'pickup' ? 'Pickup Location' : 'Delivery Zone'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {location.type === 'pickup' ? 'Collect your order from' : 'We deliver to'}
          </p>
        </div>
      </div>

      {/* Address */}
      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Icon name="MapPin" size={18} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Address</p>
            <p className="text-sm text-muted-foreground">{location.address}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Icon name="Clock" size={18} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Operating Hours</p>
            <p className="text-sm text-muted-foreground">{location.operatingHours}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Icon name="Phone" size={18} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Contact</p>
            <p className="text-sm text-muted-foreground">{location.contactNumber}</p>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="w-full h-64 rounded-lg overflow-hidden border border-border">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title={location.type === 'pickup' ? 'Pickup Location Map' : 'Delivery Zone Map'}
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${location.coordinates.lat},${location.coordinates.lng}&z=14&output=embed`}
          className="border-0"
        />
      </div>

      {/* Additional Information */}
      {location.additionalInfo.length > 0 && (
        <div className="pt-4 border-t border-border">
          <p className="text-sm font-medium text-foreground mb-3">Additional Information</p>
          <ul className="space-y-2">
            {location.additionalInfo.map((info, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Icon name="Info" size={14} className="text-primary mt-0.5 flex-shrink-0" />
                <span>{info}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default LocationInfo;