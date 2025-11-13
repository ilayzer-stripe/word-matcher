import type { Person, Match } from '../types';
import { getEmbedding, cosineSimilarity } from './embeddings';

interface PairSimilarity {
  person1: Person;
  person2: Person;
  similarity: number;
}

export async function generateMatches(people: Person[]): Promise<{ matches: Match[], unpaired: Person | null }> {
  if (people.length < 2) {
    return { matches: [], unpaired: people[0] || null };
  }

  // Get embeddings for all words
  const embeddings = await Promise.all(
    people.map(person => getEmbedding(person.word))
  );

  // Calculate all pairwise similarities
  const allPairs: PairSimilarity[] = [];
  for (let i = 0; i < people.length; i++) {
    for (let j = i + 1; j < people.length; j++) {
      const similarity = cosineSimilarity(embeddings[i], embeddings[j]);
      allPairs.push({
        person1: people[i],
        person2: people[j],
        similarity,
      });
    }
  }

  // Sort by similarity (descending - most similar first)
  allPairs.sort((a, b) => b.similarity - a.similarity);

  // Debug: Log all pairs with their similarities
  console.log('All pairwise similarities (sorted):');
  allPairs.forEach(pair => {
    console.log(`${pair.person1.name} (${pair.person1.word}) & ${pair.person2.name} (${pair.person2.word}): ${(pair.similarity * 100).toFixed(1)}%`);
  });

  // Greedy matching - pick most similar pairs
  const matches: Match[] = [];
  const paired = new Set<string>();

  for (const pair of allPairs) {
    if (!paired.has(pair.person1.id) && !paired.has(pair.person2.id)) {
      matches.push(pair);
      paired.add(pair.person1.id);
      paired.add(pair.person2.id);
    }
  }

  // Find unpaired person (if odd number)
  const unpaired = people.find(person => !paired.has(person.id)) || null;

  return { matches, unpaired };
}
