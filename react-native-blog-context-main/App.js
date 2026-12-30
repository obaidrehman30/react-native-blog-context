
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import IndexScreen from './src/screens/IndexScreen';
import AnotherScreen from './src/screens/AnotherScreen';

import { Provider } from './src/context/BlogContext';
import { StatusBar } from 'expo-status-bar';

const Stack = createStackNavigator();

export default function App() {
  return (
    <Provider>
      <NavigationContainer>
        <StatusBar style="auto" />

        <Stack.Navigator
          initialRouteName="Index"
          screenOptions={{
            headerShown: false,
            animationEnabled: true,
          }}
        >
          <Stack.Screen
            name="Index"
            component={IndexScreen}
          />

          <Stack.Screen
            name="Another"
            component={AnotherScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
