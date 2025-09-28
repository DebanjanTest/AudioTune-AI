# **App Name**: AudioTune AI

## Core Features:

- Audio Upload and Analysis: Allow users to upload audio files in various formats (MP3, WAV, FLAC, M4A, AAC, OGG, MP4, MOV). Use Gemini AI to extract key audio features like BPM, pitch, and transient characteristics, leveraging it as a tool for normalization and pre-processing. (Free, no tokenization required).
- Dynamic Scaling: Implement WaveNet AI for dynamic compression/gating. It can analyze acoustic events and apply AI-controlled volume adjustments based on user input (e.g., 'Reduce Instrument Volume: High'). (Free, no tokenization required).
- AI-Powered Delay and Echo Effects: Use an RNN AI to generate delay and echo effects, modulated in sync with the track's BPM (obtained from the analysis feature), ensuring musical, non-clashing sound. Offers user controls such as 'Short Echo Delay'. (Free, no tokenization required).
- Real-time Preview Panel: A prominent panel on the main screen which is placed directly alongside the manipulation controls. It offers play/pause buttons, and a slider, that let users hear looping audio manipulated according to parameter settings, updated nearly instantaneously using client-side manipulation and caching of short (3-5 second) previews.
- Output Format Selection: Allow users to select the output audio format (WAV or High-Quality MP3) after processing.
- Job Status Tracking: Display the status of each audio processing job (Pending, Processing, Complete, Error).

## Style Guidelines:

- Primary color: A vibrant blue (#29ABE2) to evoke feelings of technology and audio processing. It offers great visual accessibility, fitting with the accessibility requirements of this project.
- Background color: A desaturated light-blue (#D0E7F2) provides a softer contrast with the primary blue. Chosen for light color scheme.
- Accent color: A contrasting yellow (#F2E7D0), analogous to the primary color. Suitable for highlights, interactive elements and calls to action.
- Body and headline font: 'PT Sans', a modern and readable sans-serif font, ensuring legibility for users of all ages.
- Simple, universally understood icons, with high contrast and clear labels.
- Responsive grid layout that maintains pixel-perfect consistency across mobile, tablet, and desktop devices.  Touch targets at least 48x48px.
- Subtle transitions and animations to provide feedback to user actions without being distracting. Focus on quick, responsive interactions that can give a smooth, realtime feel to previewed sounds.