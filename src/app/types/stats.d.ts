export interface TopUserStatsDTO{
  userId: string;
  firstName: string;
  lastName: string;
  totalQuestions: number;
  totalTimeSpent: number; // optional valuable stat
  gradeId: string;
  gradeLabel: string;
  color:string;
}

export interface PlatformStatisticsDTO {
  totalUsers: number;
  totalLevels: number;
  completedExercises: number;
}