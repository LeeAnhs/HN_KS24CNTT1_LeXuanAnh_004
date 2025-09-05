import React from "react";
import { Book } from "../App";
import "../style/BookList.css";
import { Trash } from 'lucide-react';
import { Pen } from 'lucide-react';

interface Props {
  books: Book[];
  onDelete: (id: number) => void;
}

const BookList: React.FC<Props> = ({ books, onDelete }) => (
  <table className="book-table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Tiêu đề</th>
        <th className="actions-col">Hành động</th>
      </tr>
    </thead>
    <tbody>
      {books.map((book) => (
        <tr key={book.id}>
          <td>{book.id}</td>
          <td>{book.title}</td>
          <td className="actions-cell">
            <button title="Edit" className="action-btn edit-btn" disabled>
              <span className="icon"><Pen /></span>
            </button>
            <button title="Delete" className="action-btn delete-btn" onClick={() => onDelete(book.id)} >
              <span className="icon"><Trash /></span>
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default BookList;