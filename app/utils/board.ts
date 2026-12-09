export const isNewPost = (createdAt?: string | null): boolean => {
    if (!createdAt) return false;

    const createdTime = new Date(createdAt).getTime();
    if (Number.isNaN(createdTime)) return false;

    const oneDayMs = 24 * 60 * 60 * 1000;
    const diffMs = Date.now() - createdTime;

    return diffMs >= 0 && diffMs < oneDayMs;
};