const ACCESS_KEY = "shiori_access_token"
const REFRESH_KEY = "shiori_refresh_token"

let accessToken: string | null = localStorage.getItem(ACCESS_KEY)
let refreshToken: string | null = localStorage.getItem(REFRESH_KEY)

export const tokenStore = {
  getAccess(): string | null {
    return accessToken
  },
  getRefresh(): string | null {
    return refreshToken
  },
  set(access: string, refresh: string): void {
    accessToken = access
    refreshToken = refresh
    localStorage.setItem(ACCESS_KEY, access)
    localStorage.setItem(REFRESH_KEY, refresh)
  },
  clear(): void {
    accessToken = null
    refreshToken = null
    localStorage.removeItem(ACCESS_KEY)
    localStorage.removeItem(REFRESH_KEY)
  },
}
