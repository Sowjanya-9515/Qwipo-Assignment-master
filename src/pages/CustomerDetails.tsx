import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Customer, Address } from '@/types/customer';
import { CustomerAPI } from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Plus,
  User
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription } from '@/components/ui/alert';

const CustomerDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadCustomer(id);
    }
  }, [id]);

  const loadCustomer = async (customerId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const customerData = await CustomerAPI.getCustomer(customerId);
      if (customerData) {
        setCustomer(customerData);
      } else {
        setError('Customer not found');
      }
    } catch (error) {
      console.error('Error loading customer:', error);
      setError('Failed to load customer details');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCustomer = async () => {
    if (!customer) return;
    
    if (!window.confirm('Are you sure you want to delete this customer? This action cannot be undone.')) {
      return;
    }

    try {
      await CustomerAPI.deleteCustomer(customer.id);
      toast({
        title: "Success",
        description: "Customer deleted successfully",
      });
      navigate('/customers');
    } catch (error) {
      console.error('Error deleting customer:', error);
      toast({
        title: "Error",
        description: "Failed to delete customer",
        variant: "destructive",
      });
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    if (!customer) return;
    
    if (customer.addresses.length <= 1) {
      toast({
        title: "Cannot delete address",
        description: "Customer must have at least one address",
        variant: "destructive",
      });
      return;
    }

    if (!window.confirm('Are you sure you want to delete this address?')) {
      return;
    }

    try {
      await CustomerAPI.deleteAddress(customer.id, addressId);
      toast({
        title: "Success",
        description: "Address deleted successfully",
      });
      loadCustomer(customer.id);
    } catch (error) {
      console.error('Error deleting address:', error);
      toast({
        title: "Error",
        description: "Failed to delete address",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (error || !customer) {
    return (
      <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
          <Link to="/customers">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Customers
          </Link>
        </Button>
        
        <Alert variant="destructive">
          <AlertDescription>
            {error || 'Customer not found'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const hasMultipleAddresses = customer.addresses.length > 1;
  const primaryAddress = customer.addresses.find(addr => addr.isDefault) || customer.addresses[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="sm">
          <Link to="/customers">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Customers
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">
            {customer.firstName} {customer.lastName}
          </h1>
          <p className="text-muted-foreground">Customer Details</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link to={`/customers/${customer.id}/edit`}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Customer
            </Link>
          </Button>
          <Button variant="destructive" onClick={handleDeleteCustomer}>
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center">
              <User className="w-5 h-5 mr-2" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Full Name</p>
              <p className="text-lg">{customer.firstName} {customer.lastName}</p>
            </div>
            
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
              <span>{customer.phoneNumber}</span>
            </div>
            
            {customer.email && (
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                <span>{customer.email}</span>
              </div>
            )}
            
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="w-4 h-4 mr-2" />
              <span>Created {new Date(customer.createdAt).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Address Summary
              </span>
              <Badge variant={hasMultipleAddresses ? "default" : "secondary"}>
                {customer.addresses.length} Address{customer.addresses.length !== 1 ? 'es' : ''}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {primaryAddress && (
              <div className="space-y-2">
                <p className="font-medium">Primary Address</p>
                <div className="text-sm text-muted-foreground">
                  <div>{primaryAddress.street}</div>
                  <div>{primaryAddress.city}, {primaryAddress.state}</div>
                  <div>{primaryAddress.pincode}</div>
                  {primaryAddress.country && <div>{primaryAddress.country}</div>}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button asChild className="w-full" variant="outline">
              <Link to={`/customers/${customer.id}/edit`}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Customer Info
              </Link>
            </Button>
            
            <Button className="w-full" variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              Add New Address
            </Button>
            
            <Button className="w-full" variant="destructive" onClick={handleDeleteCustomer}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Customer
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="addresses" className="w-full">
        <TabsList>
          <TabsTrigger value="addresses">Addresses ({customer.addresses.length})</TabsTrigger>
          <TabsTrigger value="history">Activity History</TabsTrigger>
        </TabsList>
        
        <TabsContent value="addresses" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Customer Addresses</h3>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Address
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customer.addresses.map((address, index) => (
              <Card key={address.id}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between text-base">
                    <span>Address {index + 1}</span>
                    <div className="flex items-center gap-2">
                      {address.isDefault && (
                        <Badge variant="default" className="text-xs">Primary</Badge>
                      )}
                      <Button variant="ghost" size="sm">
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDeleteAddress(address.id)}
                        disabled={customer.addresses.length <= 1}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1 text-sm">
                    <div>{address.street}</div>
                    <div>{address.city}, {address.state}</div>
                    <div>{address.pincode}</div>
                    {address.country && <div>{address.country}</div>}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 border-l-2 border-primary">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Customer created</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(customer.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                
                {customer.updatedAt !== customer.createdAt && (
                  <div className="flex items-center gap-3 p-3 border-l-2 border-muted">
                    <Edit className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Last updated</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(customer.updatedAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CustomerDetails;