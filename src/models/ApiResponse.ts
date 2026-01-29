export interface ApiResponse<T> {
    status: string;
    message?: string;
    data?: T
};

export interface PaginatedApiResponse<T> extends ApiResponse<T> {
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number
    };
};
