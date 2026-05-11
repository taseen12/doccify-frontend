import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { command } = await request.json();
    
    console.log('Navigation command received:', command);
    
    // Extract route from command (e.g., "NAVIGATE: /dashboard" -> "/dashboard")
    const routeMatch = command.match(/NAVIGATE:\s*(.+)/);
    
    if (routeMatch) {
      const route = routeMatch[1].trim();
      
      // Validate route is one of the allowed routes
      const allowedRoutes = ['/', '/dashboard', '/documents', '/history', '/settings'];
      
      if (allowedRoutes.includes(route)) {
        return NextResponse.json({ 
          success: true, 
          route: route,
          message: `Navigating to ${route}` 
        });
      } else {
        return NextResponse.json({ 
          success: false, 
          error: 'Invalid route' 
        }, { status: 400 });
      }
    }
    
    return NextResponse.json({ 
      success: false, 
      error: 'Invalid command format' 
    }, { status: 400 });
    
  } catch (error) {
    console.error('Navigation API error:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 });
  }
}
