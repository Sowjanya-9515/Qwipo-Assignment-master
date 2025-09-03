import { Customer } from '@/types/customer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CustomerCardProps {
  customer: Customer;
  onDelete: (id: string) => void;
}

const CustomerCard = ({ customer, onDelete }: CustomerCardProps) => {
  const hasMultipleAddresses = customer.addresses.length > 1;
  const primaryAddress = customer.addresses.find(addr => addr.isDefault) || customer.addresses[0];

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            {customer.firstName} {customer.lastName}
          </CardTitle>
          <div className="flex gap-2">
            <Badge variant={hasMultipleAddresses ? "default" : "secondary"}>
              {hasMultipleAddresses ? "Multiple Addresses" : "Single Address"}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="flex items-center text-sm text-muted-foreground">
          <Phone className="w-4 h-4 mr-2" />
          {customer.phoneNumber}
        </div>
        
        {customer.email && (
          <div className="flex items-center text-sm text-muted-foreground">
            <Mail className="w-4 h-4 mr-2" />
            {customer.email}
          </div>
        )}
        
        {primaryAddress && (
          <div className="flex items-start text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
            <div>
              <div>{primaryAddress.street}</div>
              <div>{primaryAddress.city}, {primaryAddress.state} {primaryAddress.pincode}</div>
            </div>
          </div>
        )}
        
        <div className="flex gap-2 pt-3">
          <Button asChild variant="outline" size="sm">
            <Link to={`/customers/${customer.id}`}>
              <Edit className="w-4 h-4 mr-1" />
              View/Edit
            </Link>
          </Button>
          
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(customer.id)}
          >
            <Trash2 className="w-4 h-4 mr-1" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CustomerCard;