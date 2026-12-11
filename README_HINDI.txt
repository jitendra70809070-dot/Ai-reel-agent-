AI REELS AGENT — Gemini Backend Starter

यह संस्करण Gemini API से असली AI हिंदी स्क्रिप्ट, scene plan, title, description और hashtags बनाता है।
API key केवल backend .env में रखें। इसे index.html, GitHub या किसी को चैट में न भेजें।

स्थापना (कंप्यूटर/Node.js host पर):
1) Node.js 18+ इंस्टॉल करें।
2) ZIP extract करें।
3) .env.example की कॉपी बनाकर उसका नाम .env रखें।
4) .env में GEMINI_API_KEY= के बाद अपनी API key डालें।
5) Terminal में इस folder में चलाएँ: npm install
6) फिर चलाएँ: npm start
7) Browser में http://localhost:3000 खोलें।

Android पर केवल HTML फाइल खोलने से backend नहीं चलेगा। इसे Node.js hosting/server पर deploy करना होगा।
GitHub पर .env कभी upload न करें। .gitignore में .env शामिल है।

इस पैकेज में: Gemini AI script/scene generation, browser Hindi speech synthesis, local video preview.
इसमें अभी: AI-generated video clips, AI voice audio file, music licensing integration, fully automatic MP4 montage/rendering नहीं हैं।
Gemini free tier की model availability, quota और pricing बदल सकती है; usage limits लागू होती हैं।
