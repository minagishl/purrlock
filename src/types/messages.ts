export interface CheckBlockedMessage {
  type: 'CHECK_BLOCKED';
  url: string;
}

export interface CheckBlockedResponse {
  blocked: boolean;
  siteId?: string;
  unlocked?: boolean;
  expiresAt?: number;
}

export interface CreateUnlockMessage {
  type: 'CREATE_UNLOCK';
  siteId: string;
}

export interface GetCatGifMessage {
  type: 'GET_CAT_GIF';
}

export interface GetCatGifResponse {
  url: string;
  error?: string;
}

export type Message =
  | CheckBlockedMessage
  | CreateUnlockMessage
  | GetCatGifMessage;
