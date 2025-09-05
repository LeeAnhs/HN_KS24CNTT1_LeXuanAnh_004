import React, { useState } from "react";
import Header from "../src/component/Header";
import BookList from "../src/component/BookList";
import AddBookForm from "../src/component/AddBookForm";
import ConfirmModal from "../src/component/ConfirmModal";

export interface Book {
  id: number;
  title: string;
}

const initialBooks: Book[] = [
  { id: 1, title: "Anh" },
  { id: 2, title: "Chị" },
  { id: 3, title: "Em" },
  { id: 4, title: "Cô" },
  { id: 5, title: "Dì" },
];

function App() {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [showModal, setShowModal] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<number | null>(null);

  const handleAddBook = (title: string) => {
    const newBook = {
      id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
      title,
    };
    setBooks([...books, newBook]);
  };

  const handleDeleteClick = (id: number) => {
    setBookToDelete(id);
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    if (bookToDelete !== null) {
      setBooks(books.filter((b) => b.id !== bookToDelete));
      setBookToDelete(null);
      setShowModal(false);
    }
  };

  const handleCancelDelete = () => {
    setBookToDelete(null);
    setShowModal(false);
  };

  return (
    <div className="app-wrapper">
      <Header />
      <div className="main-content">
        <AddBookForm onAddBook={handleAddBook} />
        <BookList books={books} onDelete={handleDeleteClick} />
      </div>
      <ConfirmModal
        show={showModal}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default App;