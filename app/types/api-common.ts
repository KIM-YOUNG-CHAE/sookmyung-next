export interface ApiResponse<T = any>{
    success:boolean;
    message:string;
    data?:T;
}

export interface ApiErrorResponse{
    statusCode:number;
    message:string;
    error:string;
}