import type {Owner} from './Comment';

export interface Thread {
    id: string;
    title: string;
    body: string;
    category: string;
    createdAt: string;
    ownerId: string;
    upVotesBy: [];
    downVotesBy: [];
    totalComments: number;
}

export interface DetailThread {
    id: string;
    title: string;
    body: string;
    category: string;
    createdAt: string;
    owner: Owner;
    upVotesBy: [];
    downVotesBy: [];
    comments: Comment[];
}
