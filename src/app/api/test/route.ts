import { NextResponse } from 'next/server'
import { db, testConnection } from '@/lib/db'

export async function GET() {
  try {
    const isConnected = await testConnection()
    
    if (isConnected) {
      return NextResponse.json({ 
        status: 'success', 
        message: 'Database connected successfully' 
      })
    } else {
      return NextResponse.json({ 
        status: 'error', 
        message: 'Database connection failed' 
      }, { status: 500 })
    }
  } catch (error) {
    console.error('Test route error:', error)
    return NextResponse.json({ 
      status: 'error', 
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
