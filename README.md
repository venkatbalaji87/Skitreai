# InterviewAI

An end-to-end interview analysis web application using React + Express that processes audio/video recordings and provides AI-powered feedback for both interviewees and recruiters.

## Features

- **Role-based Analysis**: Different feedback for interviewees vs recruiters
- **AI-Powered Processing**: Uses OpenAI's Whisper for transcription and GPT-4o for analysis
- **Multiple File Formats**: Supports WebM, M4A, WAV, and MP3 files up to 500MB
- **Real-time Processing**: Live status updates and progress tracking
- **Modern UI**: Built with React, TypeScript, and TailwindCSS

## Quick Start

### Prerequisites

- Node.js 18+ installed
- OpenAI API key (get one from [OpenAI Platform](https://platform.openai.com/account/api-keys))

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5000`

## Usage

1. **Choose your role**: Select whether you're an interviewee seeking feedback or a recruiter evaluating candidates
2. **Upload your recording**: Support for WebM, M4A, WAV, and MP3 files
3. **Get AI analysis**: Receive detailed feedback tailored to your role

### For Interviewees
- Communication skills analysis
- Content quality assessment
- Actionable improvement recommendations

### For Recruiters
- Candidate evaluation reports
- Skills and cultural fit analysis
- Hiring recommendation insights

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utilities
├── server/                 # Express backend
│   ├── services/           # External service integrations
│   ├── routes.ts           # API routes
│   ├── storage.ts          # Data storage layer
│   └── index.ts            # Server entry point
├── shared/                 # Shared types and schemas
└── uploads/                # File upload directory
```

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **TailwindCSS** for styling
- **shadcn/ui** component library
- **Wouter** for routing
- **TanStack Query** for state management
- **Vite** for development and bundling

### Backend
- **Express.js** with TypeScript
- **Multer** for file uploads
- **OpenAI API** for transcription and analysis
- **Drizzle ORM** (configured for future database use)

## Configuration

### Environment Variables

- `OPENAI_API_KEY` - Required for AI processing
- `DATABASE_URL` - Optional, uses in-memory storage by default
- `NODE_ENV` - Set to 'development' or 'production'

### File Upload Limits

- Maximum file size: 500MB
- Supported formats: WebM, M4A, WAV, MP3
- Files are automatically deleted after processing

## Development

### Running Tests
```bash
# No tests configured yet
npm test
```

### Building for Production
```bash
npm run build
```

### Code Structure Guidelines

- Use TypeScript for all code
- Follow the existing component structure
- Keep business logic in the backend
- Use the shared schema for type consistency

## Troubleshooting

### Common Issues

1. **"Upload failed" error**: Check that your OpenAI API key is correctly set in `.env`
2. **File too large**: Ensure your file is under 500MB
3. **Unsupported format**: Use WebM, M4A, WAV, or MP3 files
4. **Processing stuck**: Check server logs for OpenAI API errors

### Getting Help

1. Check the browser console for client-side errors
2. Check server logs in the terminal for backend errors
3. Verify your OpenAI API key has sufficient credits
4. Ensure file formats and sizes meet requirements

## License

This project is for educational and demonstration purposes.