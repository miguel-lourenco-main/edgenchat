import { ChatInterface } from "@/components/chat/chat-interface"

// Classic chat route: the sidebar-plus-main layout. The command-center route renders the NavRail variant.
export default function ChatPage() {
  return (
    <ChatInterface layoutMode="classic" />
  )
}
