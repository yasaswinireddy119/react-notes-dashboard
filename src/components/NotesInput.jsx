import { useState, useContext, useRef, useEffect } from "react";
import { NotesContext } from "../context/NotesContext";

function NotesInput() {

  const { addNote } = useContext(NotesContext);

  const [input, setInput] = useState("");

  const inputRef = useRef(null);

}

export default NotesInput;