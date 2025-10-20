
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React, { FC, ReactNode } from 'react';


// Create a client
export const queryClient = new QueryClient();


export const invalidateQueriesCached = (queryKey: string[]) => {
  queryClient.invalidateQueries({
    queryKey,
  });
};


export const QueryClientWrapper: FC<{ children: ReactNode }> = ({
  children,
}) => {
  return (

    <QueryClientProvider client={queryClient}>
    {children}
    </QueryClientProvider>
  );
};
