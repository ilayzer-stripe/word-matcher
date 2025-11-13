export interface Person {
  id: string;
  name: string;
  word: string;
}

export interface Match {
  person1: Person;
  person2: Person;
  similarity: number;
}
