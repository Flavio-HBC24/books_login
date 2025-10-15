import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { db, auth } from '../firebase';
import { collection, addDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'BookForm'>;
type RouteProps = RouteProp<RootStackParamList, 'BookForm'>;

const BookFormScreen: React.FC = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const bookId = route.params?.bookId;

  useEffect(() => {
    if (bookId) {
      // Carregar dados do livro para edição
      const fetchBook = async () => {
        const docRef = doc(db, 'books', bookId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setTitle(data.title);
          setAuthor(data.author);
        }
      };
      fetchBook();
    }
  }, [bookId]);

  const handleSave = async () => {
    if (!title || !author) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    try {
      if (bookId) {
        // Atualizar livro existente
        const docRef = doc(db, 'books', bookId);
        await updateDoc(docRef, { title, author });
      } else {
        // Adicionar novo livro
        await addDoc(collection(db, 'books'), {
          title,
          author,
          userId: auth.currentUser?.uid,
        });
      }
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Erro', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Título do Livro"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Autor do Livro"
        value={author}
        onChangeText={setAuthor}
      />
      <Button title={bookId ? 'Atualizar Livro' : 'Adicionar Livro'} onPress={handleSave} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});

export default BookFormScreen;
