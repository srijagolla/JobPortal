const VECTOR_SIZE = 64;

function tokenize(text = "") {
    return String(text)
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter(Boolean);
}

function hashToken(token) {
    let hash = 0;

    for (let i = 0; i < token.length; i += 1) {
        hash = ((hash << 5) - hash) + token.charCodeAt(i);
        hash |= 0;
    }

    return Math.abs(hash);
}

export async function generateVector(text) {
    const vector = Array(VECTOR_SIZE).fill(0);

    tokenize(text).forEach((token) => {
        const index = hashToken(token) % VECTOR_SIZE;
        vector[index] += 1;
    });

    const magnitude = Math.sqrt(
        vector.reduce((sum, value) => sum + (value * value), 0)
    );

    if (!magnitude) {
        return vector;
    }

    return vector.map((value) => value / magnitude);
}

export function cosineSimilarity(a = [], b = []) {
    const length = Math.min(a.length, b.length);

    if (!length) {
        return 0;
    }

    let dot = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < length; i += 1) {
        dot += a[i] * b[i];
        magnitudeA += a[i] * a[i];
        magnitudeB += b[i] * b[i];
    }

    if (!magnitudeA || !magnitudeB) {
        return 0;
    }

    return dot / (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB));
}
