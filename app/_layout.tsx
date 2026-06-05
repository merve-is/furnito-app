
import React from 'react';

import '../global.css';
import { Stack } from 'expo-router';

const Layout = () => {
  return (
    <Stack>
      <Stack.Screen name='(tabs)' options={{ headerShown: false }} />

      <Stack.Screen name='product/[id]'
      options={{ headerShown: false }}/>
    </Stack>

  );
};
export default Layout;