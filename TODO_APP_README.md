# 📝 To-Do Application

A feature-rich to-do application built with Next.js and React that helps you manage your tasks efficiently.

## Features ✨

### Core Functionality (30 points total)
- ✅ **Create** (5pts) - Add new tasks with a simple input interface
- ✅ **Update** (5pts) - Edit existing tasks inline with Edit/Save/Cancel buttons
- ✅ **Delete** (5pts) - Remove tasks from your list
- ✅ **Mark as Complete** (5pts) - Toggle task completion status with a checkbox
- ✅ **Filtering Tabs** (5pts) - View tasks in three categories:
  - All Tasks - Display all tasks
  - To Do - Show only incomplete tasks
  - Completed - Show only completed tasks
- ✅ **Search** (5pts) - Find tasks by typing keywords

## How to Use

### Navigate to the App
1. Open the home page (/)
2. Click "Go to To-Do App →" button
3. Or navigate directly to `/todos`

### Adding Tasks
1. Type your task in the input field
2. Press Enter or click "Add Task" button
3. Task appears at the top of the list

### Marking Tasks Complete
- Click the checkbox next to any task to mark it as complete/incomplete
- Completed tasks show with strikethrough text

### Editing Tasks
1. Click the "Edit" button on a task
2. Modify the text in the input field
3. Press Enter or click "Save" to save changes
4. Click "Cancel" or press Escape to discard changes

### Deleting Tasks
- Click the "Delete" button on a task to remove it

### Filtering Tasks
- Click "All" tab to see all tasks
- Click "To Do" tab to see incomplete tasks only
- Click "Completed" tab to see completed tasks only
- Tab headers show the count of tasks in each category

### Searching Tasks
- Type in the search box to filter tasks by keywords
- Search works across all tabs and is case-insensitive
- Results update instantly as you type

## Project Structure

```
src/
  pages/
    index.js          - Home page with link to todo app
    todos.js          - Main to-do application component
  styles/
    todos.module.css  - Styling for the to-do app
```

## Technical Details

- **Framework**: Next.js 16.0.3
- **UI Library**: React 19.2.0
- **Styling**: CSS Modules with responsive design
- **State Management**: React hooks (useState, useMemo)
- **Data Storage**: In-memory (localStorage can be added for persistence)

## Styling Features

- Modern gradient background (purple to indigo)
- Responsive design for mobile and desktop
- Smooth transitions and hover effects
- Color-coded action buttons (Edit: yellow, Delete: red, Save: green)
- Task completion with visual feedback (strikethrough + gray color)
- Statistics panel showing task counts
- Task timestamps showing when tasks were created

## Getting Started

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open [http://localhost:3000](http://localhost:3000) in your browser

3. Click the button to access the to-do application

## Future Enhancements

- Persist tasks to localStorage or database
- Add due dates and priorities
- Create multiple lists/categories
- Share tasks with others
- Dark mode support
- Task categories/tags
- Recurring tasks
- Notifications and reminders
