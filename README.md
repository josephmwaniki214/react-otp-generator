# React OTP Generator

![OTP Generator Screenshot](images/screenshot.png)

A simple React application that generates a secure 6-digit One-Time Password (OTP) with a countdown timer.

## Preview

The application generates a random six-digit OTP, starts a five-second countdown, disables the Generate button while the OTP is active, and displays an expiration message when the timer reaches zero.

## Features

- Generate a random 6-digit OTP
- Automatic 5-second countdown
- Button disabled while the timer is running
- OTP expires automatically
- Generate a new OTP after expiration
- Responsive card layout

## React Concepts Used

- useState
- useEffect
- useRef
- Event Handling
- Conditional Rendering
- React Hooks

## Built With

- React
- JavaScript
- Vite
- CSS

## Installation

Clone the repository

```bash
git clone https://github.com/josephmwaniki214/react-otp-generator.git
```

Install dependencies

```bash
npm install
```

Run the project

```bash
npm run dev
```

## Project Structure

```
src/
├── App.jsx
├── App.css
├── main.jsx
```

## Future Improvements

- Copy OTP to clipboard
- Store OTP history
- Add dark mode
- Add custom countdown duration

## Author

Joseph Mwaniki

GitHub:
https://github.com/josephmwaniki214