import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    // Try to query the database
    const result = await db.$queryRaw`SELECT 1 as connected`
    return NextResponse.json({ 
      success: true, 
      message: 'Database connected successfully',
      result 
    })
  } catch (error) {
    console.error('Database connection error:', error)
    return NextResponse.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
