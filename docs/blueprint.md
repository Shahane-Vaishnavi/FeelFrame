# **App Name**: FeelFrame

## Core Features:

- User Authentication: Secure user login, registration, and password recovery using JWT.
- Mood Detection via Text: Submit mood via text input and receive an emotion analysis with confidence score and representative emoji. Connects to /predict_text_mood.
- Mood Detection via Selfie: Submit mood via selfie captured using the device's camera, using the CameraX library. Connects to /predict_image_mood.
- Mood Detection via Voice: Submit mood via voice input (Mic -> WAV file). Connects to /predict_voice_mood.
- Intelligent Task Manager: Users can add tasks, edit them, mark complete and set priority.  It can also be sync to backend. Tasks are automatically reordered based on mood, offering smart task prioritization. Endpoints are /update_tasks and /tasks
- AI-Powered Suggestions: Generative AI "tool" that delivers tailored suggestions, motivational quotes, breathing exercises, and recommended tasks based on detected mood. End point is /get_suggestions
- Mood Analytics Dashboard: Comprehensive mood analytics with trend lines and task completion correlations. Endpoint is /get_mood_history/{user_id}.

## Style Guidelines:

- Primary color: A calming blue (#64B5F6) to represent serenity and emotional balance.
- Background color: A light, desaturated blue (#E3F2FD) to create a peaceful atmosphere.
- Accent color: A gentle green (#81C784) to highlight positive actions and suggestions.
- Body and headline font: 'PT Sans', a humanist sans-serif.
- Use minimalist icons to represent emotions, tasks, and analytical data.
- Incorporate subtle animations to reflect mood changes and successful task completions.