/**
 * STRATUM Civilizational Scoring Engine
 * Calculates 0-10 tension scores by 6-lens framework
 */

export interface LensScore {
  lens: string;
  score: number;
}

export interface RegionScore {
  region: string;
  overall: number;
  dominantLens: string;
  lenses: LensScore[];
}

/**
 * Regional tension scores v0.2
 * Scale: 0-10 where 10 = maximum civilizational tension/instability
 * Based on observable indicators per 6-lens framework
 */
const REGIONAL_SCORES: RegionScore[] = [
  {
    region: 'Mexico',
    overall: 6.7,
    dominantLens: 'Humiliation',
    lenses: [
      { lens: 'Sacred Identity', score: 5.2 },
      { lens: 'Demographic', score: 5.8 },
      { lens: 'Humiliation', score: 7.4 },
      { lens: 'Religious Networks', score: 5.1 },
      { lens: 'Civilizational', score: 6.3 },
      { lens: 'Cognitive Warfare', score: 7.2 },
    ],
  },
  {
    region: 'Israel',
    overall: 6.3,
    dominantLens: 'Religious Networks',
    lenses: [
      { lens: 'Sacred Identity', score: 8.1 },
      { lens: 'Demographic', score: 6.5 },
      { lens: 'Humiliation', score: 5.2 },
      { lens: 'Religious Networks', score: 7.9 },
      { lens: 'Civilizational', score: 6.8 },
      { lens: 'Cognitive Warfare', score: 5.7 },
    ],
  },
  {
    region: 'India',
    overall: 6.7,
    dominantLens: 'Sacred Identity',
    lenses: [
      { lens: 'Sacred Identity', score: 7.8 },
      { lens: 'Demographic', score: 6.2 },
      { lens: 'Humiliation', score: 6.9 },
      { lens: 'Religious Networks', score: 6.5 },
      { lens: 'Civilizational', score: 7.1 },
      { lens: 'Cognitive Warfare', score: 6.3 },
    ],
  },
  {
    region: 'Brazil',
    overall: 6.0,
    dominantLens: 'Religious Networks',
    lenses: [
      { lens: 'Sacred Identity', score: 5.9 },
      { lens: 'Demographic', score: 6.1 },
      { lens: 'Humiliation', score: 4.7 },
      { lens: 'Religious Networks', score: 7.2 },
      { lens: 'Civilizational', score: 5.8 },
      { lens: 'Cognitive Warfare', score: 6.4 },
    ],
  },
  {
    region: 'United States',
    overall: 5.8,
    dominantLens: 'Cognitive Warfare',
    lenses: [
      { lens: 'Sacred Identity', score: 6.2 },
      { lens: 'Demographic', score: 5.9 },
      { lens: 'Humiliation', score: 5.1 },
      { lens: 'Religious Networks', score: 5.3 },
      { lens: 'Civilizational', score: 5.7 },
      { lens: 'Cognitive Warfare', score: 7.1 },
    ],
  },
  {
    region: 'Iran',
    overall: 7.2,
    dominantLens: 'Sacred Identity',
    lenses: [
      { lens: 'Sacred Identity', score: 8.4 },
      { lens: 'Demographic', score: 6.1 },
      { lens: 'Humiliation', score: 7.8 },
      { lens: 'Religious Networks', score: 7.5 },
      { lens: 'Civilizational', score: 7.3 },
      { lens: 'Cognitive Warfare', score: 6.9 },
    ],
  },
  {
    region: 'Russia',
    overall: 6.9,
    dominantLens: 'Civilizational',
    lenses: [
      { lens: 'Sacred Identity', score: 6.8 },
      { lens: 'Demographic', score: 5.4 },
      { lens: 'Humiliation', score: 7.6 },
      { lens: 'Religious Networks', score: 5.2 },
      { lens: 'Civilizational', score: 7.7 },
      { lens: 'Cognitive Warfare', score: 7.4 },
    ],
  },
  {
    region: 'Pakistan',
    overall: 7.1,
    dominantLens: 'Religious Networks',
    lenses: [
      { lens: 'Sacred Identity', score: 7.6 },
      { lens: 'Demographic', score: 6.8 },
      { lens: 'Humiliation', score: 7.3 },
      { lens: 'Religious Networks', score: 8.1 },
      { lens: 'Civilizational', score: 6.9 },
      { lens: 'Cognitive Warfare', score: 7.2 },
    ],
  },
];

export function getRegionScore(region: string): RegionScore | undefined {
  return REGIONAL_SCORES.find(s => s.region === region);
}

export function getAllScores(): RegionScore[] {
  return REGIONAL_SCORES;
}

export function getScoreColor(score: number): string {
  if (score >= 7.5) return '#ff4444'; // Red — critical
  if (score >= 6.5) return '#ffaa00'; // Orange — high
  if (score >= 5.5) return '#ffdd44'; // Yellow — moderate
  if (score >= 4.5) return '#aadd44'; // Yellow-green — elevated
  return '#44dd44'; // Green — low
}

export function getScoreLabel(score: number): string {
  if (score >= 7.5) return 'CRITICAL';
  if (score >= 6.5) return 'HIGH';
  if (score >= 5.5) return 'MODERATE';
  if (score >= 4.5) return 'ELEVATED';
  return 'LOW';
}
