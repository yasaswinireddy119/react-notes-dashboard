import { useContext, useState, useMemo } from "react";
import { NotesContext } from "../context/NotesContext";

function NotesList() {

  const { notes } = useContext(NotesContext);

  const [selectedIndex, setSelectedIndex] = useState(null);
  
}

export default NotesList;