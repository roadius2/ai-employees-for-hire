/**
 * Agent Gateway Service
 *
 * This service manages the WebSocket connection to AI Employee instances
 * and handles real-time communication, tool execution, and event routing.
 */

import { EventEmitter } from 'events'

export interface AgentMessage {
  id: string
  type: 'user' | 'agent' | 'system' | 'tool'
  content: string
  channel: string
  timestamp: Date
  metadata?: Record<string, unknown>
}

export interface ToolCall {
  id: string
  name: string
  parameters: Record<string, unknown>
}

export interface ToolResult {
  callId: string
  success: boolean
  result?: unknown
  error?: string
}

export type AgentEvent =
  | { type: 'message'; data: AgentMessage }
  | { type: 'tool_call'; data: ToolCall }
  | { type: 'tool_result'; data: ToolResult }
  | { type: 'status_change'; data: { status: 'online' | 'offline' | 'busy' } }
  | { type: 'error'; data: { code: string; message: string } }

export class AgentGateway extends EventEmitter {
  private ws: WebSocket | null = null
  private employeeId: string
  private gatewayUrl: string
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectDelay = 1000

  constructor(employeeId: string, gatewayUrl: string = 'ws://localhost:18789') {
    super()
    this.employeeId = employeeId
    this.gatewayUrl = gatewayUrl
  }

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      const url = `${this.gatewayUrl}/ws/employees/${this.employeeId}`
      this.ws = new WebSocket(url)

      this.ws.onopen = () => {
        this.reconnectAttempts = 0
        this.emit('connected')
        resolve()
      }

      this.ws.onmessage = (event) => {
        try {
          const agentEvent: AgentEvent = JSON.parse(event.data)
          this.handleEvent(agentEvent)
        } catch (error) {
          console.error('Failed to parse gateway message:', error)
        }
      }

      this.ws.onerror = (error) => {
        console.error('Gateway WebSocket error:', error)
        this.emit('error', error)
        reject(error)
      }

      this.ws.onclose = () => {
        this.emit('disconnected')
        this.attemptReconnect()
      }
    })
  }

  private handleEvent(event: AgentEvent) {
    switch (event.type) {
      case 'message':
        this.emit('message', event.data)
        break
      case 'tool_call':
        this.emit('tool_call', event.data)
        break
      case 'tool_result':
        this.emit('tool_result', event.data)
        break
      case 'status_change':
        this.emit('status_change', event.data)
        break
      case 'error':
        this.emit('agent_error', event.data)
        break
    }
  }

  private attemptReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      this.emit('reconnect_failed')
      return
    }

    this.reconnectAttempts++
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1)

    setTimeout(() => {
      this.emit('reconnecting', { attempt: this.reconnectAttempts })
      this.connect().catch(() => {
        // Reconnect failed, will try again
      })
    }, delay)
  }

  sendMessage(channel: string, content: string, metadata?: Record<string, unknown>) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      throw new Error('Gateway not connected')
    }

    const message: AgentMessage = {
      id: crypto.randomUUID(),
      type: 'user',
      content,
      channel,
      timestamp: new Date(),
      metadata,
    }

    this.ws.send(JSON.stringify({
      type: 'send_message',
      data: message,
    }))
  }

  submitToolResult(result: ToolResult) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      throw new Error('Gateway not connected')
    }

    this.ws.send(JSON.stringify({
      type: 'tool_result',
      data: result,
    }))
  }

  requestStatus() {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      throw new Error('Gateway not connected')
    }

    this.ws.send(JSON.stringify({
      type: 'request_status',
    }))
  }

  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
  }
}

export const createAgentGateway = (employeeId: string, gatewayUrl?: string) =>
  new AgentGateway(employeeId, gatewayUrl)
