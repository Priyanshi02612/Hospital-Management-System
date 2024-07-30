import React from 'react';
import DesktopLayout from '../DesktopLayout';
import MobileLayout from '../MobileLayout';

const AppLayout = () => {
  const isMobileSize = window.innerWidth <= 425;

  if (isMobileSize) {
    return <MobileLayout />;
  }

  return <DesktopLayout />;
};

export default AppLayout;
