import type {User} from './User';

export interface Leaderboards {
    leaderboards: LeaderboardItem[];
}

interface LeaderboardItem {
    user: User;
    score: number;
}
