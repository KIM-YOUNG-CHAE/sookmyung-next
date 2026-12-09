export interface MemberRegisterDTO {
    memberEmail: string;
    memberPassword: string;
    memberName: string;
    memberAge: number;
    memberPhone: string;
}

export interface JoinFormData extends MemberRegisterDTO {
    memberPasswordConfirm: string;
    telFirst: string;
    telMiddle: string;
    telLast: string;
}

export interface MemberLoginDTO {
    memberEmail: string;
    memberPassword: string;
}

export enum AuthProvider{
    LOCAL = "LOCAL",
    GOOGLE = "GOOGLE",
    KAKAO = "KAKAO",
    NAVER = "NAVER"
}

export interface SocialResponse{
    id:number;
    memberProvider:AuthProvider,
    memberProviderId?:string | null
}

export interface MemberDTO{
    id:number;
    memberEmail:string;
    memberName:string;
    memberAge?:number | null;
    memberPhone:string;
    socials:SocialResponse[];
}

