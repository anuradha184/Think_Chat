# ThinkChat – Real-Time Mobile Chat Application

Individual academic project developed for the  React Native module at Java Institute for Advanced Technology.

ThinkChat is a lightweight real-time messaging application for Android and iOS built with a React Native frontend and a Java Servlet + Hibernate backend using WebSocket communication.

## Features
- User registration, sign-in, and secure session/logout control
- Profile management with profile picture upload and predefined avatars
- Contact management (add new contacts, search contacts)
- Real-time one-to-one messaging via WebSocket
- Chat list and full chat history
- Pinned messages for important conversations
- In-app notifications and UI alerts
- Light / Dark theme toggle
- Country picker with phone number validation (+94 Sri Lanka default)

## System Architecture
- **Client Layer:** React Native (Android & iOS)
- **Server Layer:** Java Servlets, Hibernate ORM
- **Communication Layer:** Java WebSocket API (real-time messaging)
- **Database Layer:** MySQL (users, contacts, chats, messages)

## Tech Stack
- React Native
- Java Servlets
- Hibernate ORM
- WebSocket API
- MySQL

## Project Structure
- `ChatApp/` – React Native mobile frontend
- `backend/` – Java Servlet, Hibernate & WebSocket backend
