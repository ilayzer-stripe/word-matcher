import { useState } from 'react';
import type { Person } from '../types';
import styles from './PersonEntry.module.css';

interface PersonEntryProps {
  person: Person;
  onUpdate: (id: string, name: string, word: string) => void;
  onDelete: (id: string) => void;
}

export function PersonEntry({ person, onUpdate, onDelete }: PersonEntryProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(person.name);
  const [word, setWord] = useState(person.word);

  const handleSave = () => {
    if (name.trim() && word.trim()) {
      onUpdate(person.id, name.trim(), word.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setName(person.name);
    setWord(person.word);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };

  if (isEditing) {
    return (
      <div className={styles.entry}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Name"
          className={styles.input}
        />
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Word"
          className={styles.input}
        />
        <div className={styles.buttons}>
          <button onClick={handleSave} className={styles.saveBtn}>
            Save
          </button>
          <button onClick={handleCancel} className={styles.cancelBtn}>
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.entry}>
      <div className={styles.info}>
        <span className={styles.name}>{person.name}</span>
        <span className={styles.word}>{person.word}</span>
      </div>
      <div className={styles.buttons}>
        <button onClick={() => setIsEditing(true)} className={styles.editBtn}>
          Edit
        </button>
        <button onClick={() => onDelete(person.id)} className={styles.deleteBtn}>
          Delete
        </button>
      </div>
    </div>
  );
}
