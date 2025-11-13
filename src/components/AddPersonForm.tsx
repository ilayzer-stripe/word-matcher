import { useState } from 'react';
import styles from './AddPersonForm.module.css';

interface AddPersonFormProps {
  onAdd: (name: string, word: string) => void;
  onCancel: () => void;
}

export function AddPersonForm({ onAdd, onCancel }: AddPersonFormProps) {
  const [name, setName] = useState('');
  const [word, setWord] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && word.trim()) {
      onAdd(name.trim(), word.trim());
      setName('');
      setWord('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
        className={styles.input}
        autoFocus
      />
      <input
        type="text"
        value={word}
        onChange={(e) => setWord(e.target.value)}
        placeholder="Enter word"
        className={styles.input}
      />
      <div className={styles.buttons}>
        <button type="submit" className={styles.addBtn} disabled={!name.trim() || !word.trim()}>
          Add
        </button>
        <button type="button" onClick={onCancel} className={styles.cancelBtn}>
          Cancel
        </button>
      </div>
    </form>
  );
}
