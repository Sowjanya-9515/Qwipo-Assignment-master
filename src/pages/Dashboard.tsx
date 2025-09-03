import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, UserPlus, MapPin, Search, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CustomerAPI } from '@/services/api';
import { Customer } from '@/types/customer';
import { runTestCases } from '@/utils/testCases';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    customersWithMultipleAddresses: 0,
    customersWithSingleAddress: 0,
    totalAddresses: 0,
  });
  const [recentCustomers, setRecentCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const response = await CustomerAPI.getCustomers(1, 10);
      const customers = response.customers;

      const totalCustomers = response.total;
      const customersWithMultipleAddresses = customers.filter(c => c.addresses.length > 1).length;
      const customersWithSingleAddress = customers.filter(c => c.addresses.length === 1).length;
      const totalAddresses = customers.reduce((sum, c) => sum + c.addresses.length, 0);

      setStats({
        totalCustomers,
        customersWithMultipleAddresses,
        customersWithSingleAddress,
        totalAddresses,
      });

      setRecentCustomers(customers.slice(0, 5));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Customers',
      value: stats.totalCustomers,
      icon: Users,
      color: 'text-primary',
    },
    {
      title: 'Multiple Addresses',
      value: stats.customersWithMultipleAddresses,
      icon: MapPin,
      color: 'text-success',
    },
    {
      title: 'Single Address',
      value: stats.customersWithSingleAddress,
      icon: MapPin,
      color: 'text-warning',
    },
    {
      title: 'Total Addresses',
      value: stats.totalAddresses,
      icon: MapPin,
      color: 'text-muted-foreground',
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-16 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl font-bold">Customer Management Dashboard</h1>
        <div className="flex gap-3">
          <Button onClick={() => runTestCases()} variant="secondary">
            <Play className="w-4 h-4 mr-2" />
            Run Tests
          </Button>
          <Button asChild>
            <Link to="/customers/new">
              <UserPlus className="w-4 h-4 mr-2" />
              Add Customer
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/customers">
              <Search className="w-4 h-4 mr-2" />
              Browse All
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Customers</CardTitle>
        </CardHeader>
        <CardContent>
          {recentCustomers.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No customers found</p>
              <Button asChild className="mt-4">
                <Link to="/customers/new">Create your first customer</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {recentCustomers.map((customer) => (
                <div
                  key={customer.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <h3 className="font-medium">
                      {customer.firstName} {customer.lastName}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {customer.phoneNumber}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {customer.addresses.length} address{customer.addresses.length !== 1 ? 'es' : ''}
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link to={`/customers/${customer.id}`}>View Details</Link>
                  </Button>
                </div>
              ))}
              
              <div className="pt-4 text-center">
                <Button asChild variant="outline">
                  <Link to="/customers">View All Customers</Link>
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;