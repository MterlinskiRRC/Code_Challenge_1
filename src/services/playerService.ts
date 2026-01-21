// Define the Player data structure
export interface Player {
  id: number;
  name: string;
  wins: number;
  losses: number;
  totalScore: number;
}

// log of player data
export const players: Player[] = [
  { id: 1, name: 'ShadowStrike', wins: 15, losses: 5, totalScore: 28500 },
  { id: 2, name: 'NoobMaster', wins: 3, losses: 12, totalScore: 4200 },
  { id: 3, name: 'ProGamer99', wins: 0, losses: 0, totalScore: 0 },
];

// Function to calculate the performance rating of the players using the formula from the requirements
export const calculatePerformanceRating = (player: Player): number => {
  const totalGames = player.wins + player.losses;
  if (totalGames === 0) return 0;
  return Number(
    (((player.wins / totalGames) * 100) + (player.totalScore / totalGames)).toFixed(2)
  );
};