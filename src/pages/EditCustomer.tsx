import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Customer, CustomerFormData } from '@/types/customer';
import { CustomerAPI } from '@/services/api';
import CustomerForm from '@/components/customer/CustomerForm';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription } from '@/components/ui/alert';

const EditCustomer = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadCustomer(id);
    }
  }, [id]);

  const loadCustomer = async (customerId: string) => {
    setIsLoadingData(true);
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
      setIsLoadingData(false);
    }
  };

  const handleSubmit = async (data: CustomerFormData) => {
    if (!customer) return;
    
    setIsLoading(true);
    try {
      const updatedCustomer = await CustomerAPI.updateCustomer(customer.id, data);
      
      toast({
        title: "Success!",
        description: `Customer ${updatedCustomer.firstName} ${updatedCustomer.lastName} has been updated successfully.`,
      });
      
      navigate(`/customers/${customer.id}`);
    } catch (error) {
      console.error('Error updating customer:', error);
      toast({
        title: "Error",
        description: "Failed to update customer. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingData) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/3 mb-4"></div>
          <div className="h-96 bg-muted rounded"></div>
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

  const primaryAddress = customer.addresses.find(addr => addr.isDefault) || customer.addresses[0];

  const initialData: CustomerFormData = {
    firstName: customer.firstName,
    lastName: customer.lastName,
    phoneNumber: customer.phoneNumber,
    email: customer.email || '',
    street: primaryAddress?.street || '',
    city: primaryAddress?.city || '',
    state: primaryAddress?.state || '',
    pincode: primaryAddress?.pincode || '',
    country: primaryAddress?.country || 'USA',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="sm">
          <Link to={`/customers/${customer.id}`}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Customer
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Edit Customer</h1>
          <p className="text-muted-foreground">
            Update {customer.firstName} {customer.lastName}'s information
          </p>
        </div>
      </div>

      <CustomerForm
        initialData={initialData}
        onSubmit={handleSubmit}
        isLoading={isLoading}
        submitText="Update Customer"
      />
    </div>
  );
};

export default EditCustomer;