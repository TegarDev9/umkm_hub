import React from 'react';
import { GluestackUIProvider as Provider } from '@gluestack-ui/themed';
import { gluestackUIConfig } from '../../config/gluestack-ui.config';

interface GluestackUIProviderProps {
  children: React.ReactNode;
}

export const GluestackUIProvider: React.FC<GluestackUIProviderProps> = ({ children }) => {
  return (
    <Provider config={gluestackUIConfig}>
      {children}
    </Provider>
  );
};