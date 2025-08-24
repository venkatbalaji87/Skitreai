import OpenAI from 'openai';
import fs from 'fs';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function transcribeAudio(audioFilePath: string): Promise<string> {
  try {
    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(audioFilePath),
      model: 'whisper-1',
      response_format: 'text'
    });
    
    return transcription;
  } catch (error) {
    console.error('Transcription error:', error);
    throw new Error('Failed to transcribe audio');
  }
}

export async function analyzeInterviewForInterviewee(transcription: string, interviewType?: string | null, additionalContext?: string | null): Promise<string> {
  const contextPrompt = interviewType ? ` This was a ${interviewType} interview.` : '';
  const additionalPrompt = additionalContext ? ` Additional context: ${additionalContext}` : '';

  const prompt = `You are an expert interview coach providing feedback to an INTERVIEWEE. 

Analyze the following interview transcription and provide comprehensive feedback focused on helping the candidate improve their performance:${contextPrompt}${additionalPrompt}

TRANSCRIPTION:
${transcription}

Please provide feedback covering:

1. **Communication Skills**: Clarity, articulation, pace, and confidence in responses
2. **Content Quality**: Depth of answers, use of specific examples, relevance to questions
3. **Interview Technique**: Structure of responses (STAR method), handling difficult questions
4. **Areas for Improvement**: Specific suggestions for better performance
5. **Strengths**: What the candidate did well
6. **Recommendations**: Actionable advice for future interviews

Format your response with clear headings and bullet points. Be constructive and encouraging while providing honest feedback.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2000,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || 'Unable to generate analysis';
  } catch (error) {
    console.error('Analysis error:', error);
    throw new Error('Failed to analyze interview');
  }
}

export async function analyzeInterviewForRecruiter(transcription: string, interviewType?: string | null, additionalContext?: string | null): Promise<string> {
  const contextPrompt = interviewType ? ` This was a ${interviewType} interview.` : '';
  const additionalPrompt = additionalContext ? ` Additional context: ${additionalContext}` : '';

  const prompt = `You are an expert HR consultant providing analysis to a RECRUITER/HIRING MANAGER.

Analyze the following interview transcription and provide comprehensive insights to help make an informed hiring decision:${contextPrompt}${additionalPrompt}

TRANSCRIPTION:
${transcription}

Please provide analysis covering:

1. **Candidate Assessment**: Overall impression and fit for the role
2. **Technical Competency**: Demonstration of required skills and knowledge
3. **Soft Skills**: Communication, problem-solving, teamwork, leadership potential
4. **Cultural Fit**: Alignment with company values and team dynamics
5. **Red Flags**: Any concerning responses or behavioral indicators
6. **Strengths**: Key positive attributes and standout qualities
7. **Areas of Concern**: Potential weaknesses or gaps to address
8. **Hiring Recommendation**: Clear recommendation with reasoning
9. **Follow-up Questions**: Suggested additional questions for next rounds

Format your response with clear headings and bullet points. Provide objective, professional analysis to support the hiring decision.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2000,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || 'Unable to generate analysis';
  } catch (error) {
    console.error('Analysis error:', error);
    throw new Error('Failed to analyze interview');
  }
}


