export type ChatRole = "user" | "assistant"

export interface ChatThread {
  id: string
  title: string
  createdAt: number
  updatedAt: number
}

export interface ChatMessage {
  id: string
  chatId: string
  role: ChatRole
  content: string
  createdAt: number
}

// Backup file format. `version` is checked on import, so bump it when the shape changes.
export interface ChatExportV1 {
  version: 1
  exportedAt: number
  chats: ChatThread[]
  messages: ChatMessage[]
}


