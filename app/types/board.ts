import {
    Control,
    FieldErrors,
    UseFormRegister,
    UseFormSetValue,
    UseFormWatch,
} from "react-hook-form";

// ==========================================
// 1. 데이터 및 API 타입 (DB / 서버 통신용)
// ==========================================

// 게시판 종류 구분값 (공지, 뉴스, 갤러리, FAQ)
export type BoardType = "NOTICE" | "NEWS" | "GALLERY" | "FAQ";

// 상세 화면 하단 '이전글 / 다음글'에 쓰이는 최소 게시글 정보
export interface AdjacentBoardItem {
    id: number;
    title: string;
}

// 목록 및 상세 화면에서 내려주는 게시글 한 건의 전체 데이터
export interface BoardItem {
    id: number;
    memberId: number;
    boardType: BoardType;
    title: string;
    content: string;
    writer: string;
    viewCount?: number;
    topNoticeYn: boolean;
    noticeStartDt?: string | null;
    noticeEndDt?: string | null;
    category?: string | null;
    thumbUrl?: string | null;
    createdAt: string;
    prevPost?: AdjacentBoardItem | null;
    nextPost?: AdjacentBoardItem | null;
}

// 페이지네이션 계산에 필요한 전체 개수 및 페이지 정보
export interface PaginationMeta {
    page: number;
    perPage: number;
    totalPages: number;
    totalCount: number;
}

// 게시글 목록 API 응답 형태 (게시글 배열 + 페이지 정보)
export interface BoardListResponse {
    data: BoardItem[];
    pagination: PaginationMeta;
}

// 게시글 등록/수정 시 서버로 보내는 요청 데이터 (서버가 채워주는 id, memberId, createdAt 제외)
export type BoardSavePayload = Omit<
    BoardItem,
    "id" | "memberId" | "createdAt" | "viewCount" | "prevPost" | "nextPost"
> & {
    viewCount?: number;
};
// ==========================================
// 2. 공통 Props 조각 (여러 컴포넌트에서 함께 쓰는 속성)
// ==========================================

// 게시판 기본 경로 및 목록/FAQ 삭제 액션 공통 Props
export interface BoardCommonProps {
    basePath?: string;
    onDelete?: (id: string | number) => void;
    isDeleting?: boolean;
}

// 현재 페이지, 전체 글 수, 페이지당 노출 개수 공통 Props
export interface PaginationStateProps {
    currentPage?: number;
    totalCount?: number;
    pageSize?: number;
}

// ==========================================
// 3. 게시판 화면 및 목록 컴포넌트 Props
// ==========================================

// 게시판 전체 레이아웃(BoardList)에 전달하는 Props
export interface BoardListProps extends BoardCommonProps, PaginationStateProps {
    boardListType: "common" | "faq" | "img";
    posts?: BoardItem[];
    hasCategory?: boolean;
    hasSearch?: boolean;
    categories?: CategoryItem[];
    currentCategory?: string;
    onSelectCategory?: (categoryId: string) => void;
    searchOptions?: SearchItem[];
    onPageChange?: (page: number) => void;
    onSearch?: (searchType: string, keyword: string) => void;
}

// 일반 표형 목록(BoardCommonList)에 전달하는 Props
export interface BoardCommonListProps extends PaginationStateProps {
    basePath?: string;
    posts?: BoardItem[];
}

// FAQ 아코디언 목록(BoardFaqList)에 전달하는 Props
export interface BoardFaqListProps extends BoardCommonProps {
    posts: BoardItem[];
}

// 게시글 상세 화면(BoardDetail)에 전달하는 Props
export interface BoardDetailProps {
    id: string;
    basePath?: string;
    post?: BoardItem;
    onDelete?: () => void;
}

// ==========================================
// 4. 글쓰기/수정 폼 및 버튼 Props
// ==========================================

// 글쓰기/수정 화면 입력 폼 값 타입 (react-hook-form 기준)
export interface BoardWriteFormData {
    topNoticeYn: boolean;
    noticeStartDt: string;
    noticeEndDt: string;
    title: string;
    writer: string;
    type: string;
    content: string;
    thumb: string;
    originalUrl?: string;
}

// 글쓰기 각 입력 칸(제목, 내용, 작성자 등)에 넘기는 폼 제어 Props
export interface BoardWriteFieldProps {
    register: UseFormRegister<BoardWriteFormData>;
    errors: FieldErrors<BoardWriteFormData>;
    control?: Control<BoardWriteFormData>;
    watch?: UseFormWatch<BoardWriteFormData>;
    setValue?: UseFormSetValue<BoardWriteFormData>;
}

// 글쓰기/수정 컴포넌트(BoardWrite)에 넘기는 설정 및 제출 핸들러 Props
export interface BoardWriteProps {
    fields: ("notice" | "title" | "writer" | "type" | "content" | "thumb")[];
    basePath?: string;
    initialData?: Partial<BoardWriteFormData>;
    onSubmitForm?: (data: BoardWriteFormData) => void;
}

// 목록/상세/작성 하단 버튼 영역(BoardButton) Props
export interface BoardButtonProps {
    mode: "list" | "detail" | "write";
    align?: "left" | "center" | "right";
    basePath?: string;
    id?: string | number;
    canEdit?: boolean;
    onDelete?: () => void;
}

// ==========================================
// 5. 검색, 카테고리, 페이지네이션 UI Props
// ==========================================

// 검색 조건 셀렉트 옵션 한 개(예: 전체, 제목, 작성자)
export interface SearchItem {
    id: string;
    option: string;
}

// 검색바(BoardSearch) Props
export interface BoardSearchProps {
    searchCategory: SearchItem[];
    currentSearch: string;
    onSelectSearch: (id: string) => void;
    onSearch: (keyword: string) => void;
}

// 카테고리 탭/필터 항목 한 개
export interface CategoryItem {
    id: string;
    label: string;
}

// 카테고리 필터(BoardCategory) Props
export interface BoardCategoryProps {
    categories: CategoryItem[];
    currentCategory: string;
    onSelectCategory: (id: string) => void;
}

// 페이지 번호 이동(BoardPagination) Props
export interface BoardPaginationProps {
    currentPage: number;
    totalCount: number;
    pageSize?: number;
    onPageChange: (page: number) => void;
}