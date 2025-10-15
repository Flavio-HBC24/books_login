import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'BooksList'>;

interface Book {
  id: string;
  title: string;
  author: string;
}

const BooksListScreen: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    const booksRef = collection(db, 'books');
    const q = query(booksRef, where('userId', '==', auth.currentUser?.uid));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const list: Book[] = [];
      querySnapshot.forEach((doc) => {
        list.push({ id: doc.id, ...(doc.data() as any) });
      });
      setBooks(list);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string) => {
    Alert.alert('Confirmar', 'Deseja excluir este livro?', [
      { text: 'Cancelar' },
      {
        text: 'Excluir',
        onPress: async () => {
          await deleteDoc(doc(db, 'books', id));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Button title="Adicionar Livro" onPress={() => navigation.navigate('BookForm')} />
      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.bookItem}
            onPress={() => navigation.navigate('BookForm', { bookId: item.id })}
          >
            <View>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.author}>{item.author}</Text>
            </View>
            <Button title="Excluir" onPress={() => handleDelete(item.id)} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  bookItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    borderRadius: 5,
  },
  title: { fontSize: 16, fontWeight: 'bold' },
  author: { fontSize: 14, color: '#555' },
});

export default BooksListScreen;
