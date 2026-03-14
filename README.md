AI Study Topic Explainer

This is a simple AI-powered web application that explains study topics in simple language for students.

Features

- Enter any study topic
- AI generates a simple explanation
- Built with Next.js and Gemini API

Tech Stack

- Next.js
- TypeScript
- Gemini API

How it Works

1. User enters a topic.
2. The frontend sends the topic to a Next.js API route.
3. The API route calls the Gemini AI model.
4. The AI generates an explanation and returns it to the frontend.

Setup Instructions

1. Clone the repository
2. Install dependencies

npm install

3. Create ".env.local"

GEMINI_API_KEY=your_api_key

4. Run the project

npm run dev

5. Open

http://localhost:3000

Example

Input:
Photosynthesis

Output:
Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to produce food and release oxygen