import React from 'react';

import { getErrorMessage, isNetworkError, type ApiError } from '@/api/getErrorMessage';
import { EmptyState } from '@/components/EmptyState';

type ErrorStateProps = {
  error: ApiError;
  onRetry: () => void;
  testID?: string;
};

/**
 * A failed request, explained in plain words with a "Try again" button.
 * No connection gets its own icon, so the user knows the fix is on their side.
 */
export function ErrorState({ error, onRetry, testID }: ErrorStateProps) {
  const offline = isNetworkError(error);

  return (
    <EmptyState
      icon={offline ? 'wifi-off' : 'alert-triangle'}
      title={offline ? 'No connection' : 'Something went wrong'}
      message={getErrorMessage(error)}
      actionLabel="Try again"
      actionIcon="refresh-cw"
      onAction={onRetry}
      testID={testID}
    />
  );
}
