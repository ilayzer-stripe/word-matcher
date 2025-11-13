import winkNLP from 'wink-nlp';
import model from 'wink-eng-lite-web-model';
import vectors from 'wink-embeddings-sg-100d';

let nlp: any = null;
let its: any = null;
let as: any = null;

export async function loadModel(): Promise<void> {
  if (nlp) return;

  // Initialize wink-nlp with the model and embeddings
  nlp = winkNLP(model, ['sbd'], vectors);
  its = nlp.its;
  as = nlp.as;
}

export async function getEmbedding(text: string): Promise<number[]> {
  await loadModel();

  const word = text.toLowerCase().trim();

  // Process the word through wink-nlp
  const doc = nlp.readDoc(word);

  // Get the vector using the correct API: out(its.value, as.vector)
  const vector = doc.tokens()
    .filter((t: any) => t.out(its.type) === 'word')
    .out(its.value, as.vector);

  if (!vector || vector.length === 0) {
    console.warn(`Word "${word}" not found in embeddings vocabulary`);
    return new Array(100).fill(0);
  }

  // Convert to regular array
  return Array.from(vector);
}

export function cosineSimilarity(vecA: number[], vecB: number[]): number {
  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
  return dotProduct / (magnitudeA * magnitudeB);
}
