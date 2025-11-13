import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import styles from './App.module.css';
import type { Person, Match } from './types';
import { PersonEntry } from './components/PersonEntry';
import { AddPersonForm } from './components/AddPersonForm';
import { MatchResults } from './components/MatchResults';
import { loadModel } from './utils/embeddings';
import { generateMatches } from './utils/matcher';

function App() {
  const [people, setPeople] = useState<Person[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [matches, setMatches] = useState<Match[] | null>(null);
  const [unpaired, setUnpaired] = useState<Person | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Initialize embeddings
    loadModel();
  }, []);

  useEffect(() => {
    // Add keyboard listener for Enter key
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only trigger if not in the add form, not showing matches, and target is not an input
      if (e.key === 'Enter' && !showAddForm && !matches && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        setShowAddForm(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showAddForm, matches]);

  const handleAddPerson = (name: string, word: string) => {
    const newPerson: Person = {
      id: uuidv4(),
      name,
      word,
    };
    setPeople([...people, newPerson]);
    setShowAddForm(false);
    setMatches(null); // Reset matches when adding new person
  };

  const handleUpdatePerson = (id: string, name: string, word: string) => {
    setPeople(people.map(p => p.id === id ? { ...p, name, word } : p));
    setMatches(null); // Reset matches when updating
  };

  const handleDeletePerson = (id: string) => {
    setPeople(people.filter(p => p.id !== id));
    setMatches(null); // Reset matches when deleting
  };

  const handleMatch = async () => {
    if (people.length < 2) {
      alert('Please add at least 2 people to create matches.');
      return;
    }

    setIsLoading(true);
    try {
      const result = await generateMatches(people);
      setMatches(result.matches);
      setUnpaired(result.unpaired);
    } catch (error) {
      console.error('Error generating matches:', error);
      alert('Failed to generate matches. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMatches(null);
    setUnpaired(null);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>OCS API Onsite</h1>

      {matches ? (
        <MatchResults matches={matches} unpaired={unpaired} onReset={handleReset} />
      ) : (
        <>
          <div className={styles.peopleList}>
            {people.map(person => (
              <PersonEntry
                key={person.id}
                person={person}
                onUpdate={handleUpdatePerson}
                onDelete={handleDeletePerson}
              />
            ))}
            {showAddForm && (
              <AddPersonForm
                onAdd={handleAddPerson}
                onCancel={() => setShowAddForm(false)}
              />
            )}
          </div>

          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className={styles.addButton}
              disabled={isLoading}
            >
              + Add Person
            </button>
          )}

          {people.length >= 2 && (
            <button
              onClick={handleMatch}
              className={styles.matchButton}
              disabled={isLoading}
            >
              {isLoading ? 'Matching...' : 'Done'}
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default App;
