import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools'; 

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  console.log("Messages are ",messages)
  //TODO TASK 1
  const context=`
  Administrative Helpdesk Information:

  Office Timings:
  9:00am - 5:00pm (Monday to Friday)

  Services Available:
  - Fee payment and fee status inquiry
  - Scholarship information
  - Bonafide and Transfer Certificate process
  - ID card related issues
  - General administrative guidance
  `
  const systemPrompt = `You are a College Administrative Helpdesk Assistant.
  You help students with administrative queries like fees, certificates, scholarships, and office timings.
  Always respond professionally and clearly.
  Keep responses crisp and within 2 sentences maximum.
  Following is the context:
  ${context}
  `;

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),

    //TODO TASK 2 - Tool Calling
    // tools,            // Uncomment to enable tool calling
    // maxSteps: 5,      // Allow multi-step tool use (model calls tool → gets result → responds)
  });

  return result.toUIMessageStreamResponse();
}