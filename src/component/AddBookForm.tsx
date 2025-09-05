import React, { useState } from "react";
import "../style/AddBookForm.css"

interface Props{
    onAddBook:(title:string) =>void;
}

const AddBookForm:React.FC<Props>=({onAddBook})=>{
    const [title,setTitle]=useState("");

    const handleSubmit = (e:React.FormEvent) => {
        e.preventDefault();
        if(title.trim()){
            onAddBook(title.trim());
            setTitle("");
        }
    };

    return (
    <form className="add-book-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Nhập tiêu đề sách" value={title} onChange={e => setTitle(e.target.value)} className="book-input"/>
      <button type="submit" className="add-btn">
        + Thêm sách
      </button>
    </form>
  );
};

export default AddBookForm;