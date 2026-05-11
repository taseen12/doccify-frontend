import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export function useNavigationAgent() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [agentResponse, setAgentResponse] = useState('');

  // Ensure we're on client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Poll for navigation commands from the agent
  useEffect(() => {
    if (!isListening || !isClient || typeof window === 'undefined') return;

    const pollInterval = setInterval(async () => {
      try {
        // Connect to Python agent server
        const response = await fetch('http://localhost:8000/agent-status');
        const data = await response.json();
        
        if (data.command) {
          setAgentResponse(data.command);
          handleNavigationCommand(data.command);
        }
      } catch (error) {
        console.log('Agent polling error:', error);
      }
    }, 1000); // Poll every second

    return () => clearInterval(pollInterval);
  }, [isListening, isClient]);

  const handleNavigationCommand = (command) => {
    console.log('Processing navigation command:', command);
    
    // Extract route from command
    const routeMatch = command.match(/NAVIGATE:\s*(.+)/);
    
    if (routeMatch) {
      const route = routeMatch[1].trim();
      console.log('Navigating to:', route);
      
      // Perform navigation
      router.push(route);
      
      // Stop listening after successful navigation
      setIsListening(false);
      setAgentResponse('');
    }
  };

  const sendCommandToAgent = async (userInput) => {
    if (!isClient || typeof window === 'undefined') return;
    
    try {
      // Send user input to Python agent
      const response = await fetch('http://localhost:8000/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: userInput }),
      });

      const data = await response.json();
      
      if (data.answer) {
        setAgentResponse(data.answer);
        handleNavigationCommand(data.answer);
      }
    } catch (error) {
      console.error('Error sending command to agent:', error);
      setAgentResponse('Error communicating with agent');
    }
  };

  const startListening = () => {
    setIsListening(true);
    setAgentResponse('');
  };

  const stopListening = () => {
    setIsListening(false);
    setAgentResponse('');
  };

  return {
    isListening,
    agentResponse,
    startListening,
    stopListening,
    sendCommandToAgent
  };
}
