let accessToken: string | null = null

export const tokenStore = {
  getAccess(): string | null {
    return accessToken
  },
  set(access: string): void {
    accessToken = access
  },
  clear(): void {
    accessToken = null
  },
}
