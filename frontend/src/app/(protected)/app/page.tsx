'use client';

import { useAuth } from '@/contexts/AuthContext';
import { PageHeading, BodyText } from '@/components/components';

export default function AppPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-secondary-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeading className="mb-4">Welcome to Friends of Friends</PageHeading>
        {user && (
          <BodyText className="text-secondary-600">
            Hello, {user.first_name}! Your app is ready.
          </BodyText>
        )}
      </div>
    </div>
  );
}
