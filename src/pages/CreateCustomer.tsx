import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CustomerFormData } from '@/types/customer';
import { CustomerAPI } from '@/services/api';
import CustomerForm from '@/components/customer/CustomerForm';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const CreateCustomer = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (data: CustomerFormData) => {
    setIsLoading(true);
    try {
      const customer = await CustomerAPI.createCustomer(data);
      
      toast({
        title: "Success!",
        description: `Customer ${customer.firstName} ${customer.lastName} has been created successfully.`,
      });
      
      // Redirect to customer details page
      navigate(`/customers/${customer.id}`);
    } catch (error) {
      console.error('Error creating customer:', error);
      toast({
        title: "Error",
        description: "Failed to create customer. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="sm">
          <Link to="/customers">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Customers
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Add New Customer</h1>
          <p className="text-muted-foreground">
            Create a new customer record with their details and address information
          </p>
        </div>
      </div>

      <CustomerForm
        onSubmit={handleSubmit}
        isLoading={isLoading}
        submitText="Create Customer"
      />
    </div>
  );
};

export default CreateCustomer;