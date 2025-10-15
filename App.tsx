import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';
import BooksListScreen from './screens/BooksListScreen';
import BookFormScreen from './screens/BookFormScreen';

export type RootStackParamList = {
  Login: undefined;
  BooksList: undefined;
  BookForm: { bookId?: string } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="BooksList" component={BooksListScreen} />
        <Stack.Screen name="BookForm" component={BookFormScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
