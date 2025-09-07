import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link as RouterLink } from 'react-router-dom';

function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto my-8 p-6 bg-background-paper rounded-lg shadow-xl">
      <h1 className="text-4xl font-bold text-primary-dark mb-4">
        Welcome to Your Dashboard, {user?.firstName}!
      </h1>
      <p className="text-lg text-text-secondary mb-6">
        Your current role: <strong className="font-semibold text-primary-DEFAULT">{user?.role.replace(/_/g, ' ').toUpperCase()}</strong>
      </p>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4 text-text-DEFAULT">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {user?.role === 'estate_manager' && (
            <>
              <DashboardCard title="Manage Users" link="/admin/users" description="Add, edit, or remove estate residents." />
              <DashboardCard title="View Analytics" link="/analytics" description="Monitor levy collections, alerts, and occupancy." />
              <DashboardCard title="Manage Properties" link="/properties/manage" description="Add or update house and utility details." />
            </>
          )}
          {user?.role === 'tenant' && (
            <>
              <DashboardCard title="Report a Fault" link="/maintenance/report" description="Submit issues for your property." />
              <DashboardCard title="View Payments" link="/payments" description="Access your payment history and reminders." />
              <DashboardCard title="Announcements" link="/info/announcements" description="Stay updated with estate news." />
            </>
          )}
          {user?.role === 'landlord' && (
            <>
              <DashboardCard title="My Properties" link="/landlord/properties" description="Manage your owned properties." />
              <DashboardCard title="Payment History" link="/payments" description="Review payments for your properties." />
              <DashboardCard title="New Listing" link="/vendor/list-property" description="Advertise vacant properties." />
            </>
          )}
          {user?.role === 'security_personnel' && (
            <>
              <DashboardCard title="Monitor Alerts" link="/security/alerts" description="Respond to security incidents." />
              <DashboardCard title="Manage Visitors" link="/visitors" description="Track guest entry and exit." />
              <DashboardCard title="Incident Reports" link="/security/reports" description="Review reported suspicious activities." />
            </>
          )}
          {user?.role === 'maintenance_staff' && (
            <>
              <DashboardCard title="My Tasks" link="/maintenance/my-tasks" description="View and update assigned maintenance requests." />
              <DashboardCard title="Submit Report" link="/maintenance/submit-report" description="File reports on completed work." />
            </>
          )}
          {user?.role === 'vendor' && (
            <>
              <DashboardCard title="My Services" link="/vendor/services" description="Manage your craftwork/service listings." />
              <DashboardCard title="Property Listings" link="/vendor/list-property" description="Add or manage properties for rent/sale." />
            </>
          )}
        </div>
      </div>
      <p className="mt-8 text-sm text-center text-text-secondary">
        This is a placeholder dashboard. More features will be added here based on your role.
      </p>
    </div>
  );
}

// Reusable Dashboard Card Component
const DashboardCard = ({ title, description, link }) => (
  <RouterLink to={link} className="block">
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
      <h3 className="text-xl font-semibold mb-2 text-primary-DEFAULT">{title}</h3>
      <p className="text-text-secondary text-sm">{description}</p>
    </div>
  </RouterLink>
);


export default DashboardPage;