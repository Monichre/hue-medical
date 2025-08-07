"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Bot, MessageSquare, Send, X } from "lucide-react"

// Legacy chatbot component - replaced by MedicalAssistant
export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Array<{id: string, role: 'user' | 'assistant', content: string}>>([])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = { id: Date.now().toString(), role: 'user' as const, content: input }
    setMessages(prev => [...prev, userMessage])
    setInput("")

    // Simple response for demo purposes
    setTimeout(() => {
      const assistantMessage = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant' as const, 
        content: "Thank you for your message. For full AI functionality, please use the Hue Medical Assistant chat bubble." 
      }
      setMessages(prev => [...prev, assistantMessage])
    }, 1000)
  }

  const toggleChat = () => setIsOpen(!isOpen)

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {isOpen && (
        <div className="mb-4 w-80 h-96 bg-white border border-sage-200 rounded-lg shadow-lg flex flex-col">
          <div className="flex items-center justify-between p-3 border-b border-sage-200">
            <h3 className="font-semibold text-sage-900">Legacy Chat</h3>
            <button onClick={toggleChat} className="p-1 hover:bg-sage-100 rounded">
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-1 p-3 overflow-y-auto space-y-2">
            {messages.map((message) => (
              <div key={message.id} className={cn(
                "flex gap-2",
                message.role === 'user' ? "justify-end" : "justify-start"
              )}>
                <div className={cn(
                  "max-w-xs p-2 rounded-lg text-sm",
                  message.role === 'user' 
                    ? "bg-sage-600 text-white" 
                    : "bg-sage-100 text-sage-900"
                )}>
                  {message.content}
                </div>
              </div>
            ))}
          </div>
          
          <form onSubmit={handleSubmit} className="p-3 border-t border-sage-200 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 p-2 border border-sage-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-sage-500"
            />
            <button 
              type="submit"
              className="p-2 bg-sage-600 text-white rounded hover:bg-sage-700"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
      
      <button
        onClick={toggleChat}
        className="p-3 bg-sage-600 text-white rounded-full shadow-lg hover:bg-sage-700"
      >
        <MessageSquare className="w-5 h-5" />
      </button>
    </div>
  )
}