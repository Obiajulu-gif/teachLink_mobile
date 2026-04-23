# TeachLink Mobile

The mobile application for the TeachLink platform, giving technocrats a way to share and consume knowledge on the go.

## Built With

- **Expo (React Native)**
- **Expo Router**
- **Tailwind (via NativeWind)**
- **Zustand**
- **Axios**
- **Socket.IO for real-time features**

## Running the App

```bash
git clone https://github.com/your-org/teachme-mobile.git
cd teachme-mobile
cp .env.example .env
npm install
npx expo start
```

## Features

- Cross-platform iOS and Android support
- Share and browse knowledge content
- Live chat and push notifications
- Earn from your contributions
- Dark/light mode

## Navigation

TeachLink Mobile uses Expo Router for file-based routing. Route files live in `app/`; feature screens and reusable UI stay in `src/`.

## Folder Structure

```text
app/
|-- _layout.tsx
|-- index.tsx
|-- profile.tsx
|-- settings.tsx
`-- course-viewer.tsx
src/
|-- screens/
|-- components/
|-- services/
`-- store/
```

[Figma Link](https://www.figma.com/design/0RX6a19AbtemWmq8GLX1Y4/TeachLink-Project?node-id=0-1&t=gfrhW9c55Pxnfrl1-0)
