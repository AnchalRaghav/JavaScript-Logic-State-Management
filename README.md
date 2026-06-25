# JavaScript Logic & State Management

A state-driven, interactive To-Do List application built to demonstrate DOM manipulation, event handling, and local data persistence using Vanilla JavaScript.

## Key Features

- **Full CRUD Functionality:** Users can Create, Read, Update (edit text and toggle completion), and Delete tasks seamlessly.
- **Local Storage Persistence:** The application state is synchronized with `window.localStorage`. Tasks are saved instantly and persist across browser reloads or accidental tab closures.
- **Advanced Filtering:** Tasks can be filtered dynamically into three views: "All", "Active", and "Completed" without losing the underlying data state.
- **Event Delegation:** Instead of attaching hundreds of event listeners to individual task buttons, the app uses a single delegated event listener on the parent container `<ul>` for optimal memory usage and performance.
- **Premium UI:** Designed with a modern, glassmorphism-inspired dark mode aesthetic.

## File Structure

- `index.html`: The HTML skeleton containing the form, filters, and a hidden `<template>` tag for dynamic rendering.
- `style.css`: The stylesheet providing the premium visual aesthetic, layout, and animations.
- `app.js`: The Vanilla JavaScript logic handling state arrays, filtering logic, and DOM manipulation.

## How to Run

Simply open the `index.html` file in any modern web browser.

## GitHub Author Details

- **Email:** anchalraghav275@gmail.com
- **GitHub Username:** AnchalRaghav
- **Name:** Anchal Raghav
