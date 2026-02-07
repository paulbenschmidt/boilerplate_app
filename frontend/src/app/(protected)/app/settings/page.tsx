'use client';

import { useAuth } from '@/contexts/AuthContext';
import { PageHeading, BodyText } from '@/components/components';

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-secondary-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <PageHeading className="mb-8">Settings</PageHeading>
        {user && (
          <div className="bg-white rounded-lg border border-secondary-200 p-6">
            <BodyText className="text-secondary-600 mb-2">
              <strong>Email:</strong> {user.email}
            </BodyText>
            <BodyText className="text-secondary-600">
              <strong>Name:</strong> {user.first_name} {user.last_name}
            </BodyText>
          </div>
        )}
      </div>
    </div>
  );
}
