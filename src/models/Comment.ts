export interface Comment {
    id: string;
    content: string;
    createdAt: string;
    upVotesBy: [];
    downVotesBy: [];
    owner: Owner;
}

export interface Owner {
    id: string;
    name: string;
    email: string;
}
