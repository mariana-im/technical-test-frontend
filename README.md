# technical-test-frontend
Help Desk ticket management – A responsive React frontend for managing tickets, featuring editable tables. Built with React, TailwindCSS, and modern UI/UX practices.

# How to run the project
Follow these steps to set up the frontend locally:
1. Clone the repository
2. Navigate to the project directory:
- cd ticket-dashboard-frontend
3. Install dependencies:
- npm install
- npm install tailwindcss @tailwindcss/vite
4. Create a .env file in the root directory.
5. Add the URL where your API is running (your localhost endpoint).
6. npm run dev

# Technical decisions made
- Integrated functional and robust CRUD system.
- Instead of adding buttons for modifying and deleting decided to include intuitive icons on each row.
  
- Applied validation in the following ways:
1. User is not allowed to type in the priority and status.
2. You can't create a new ticket if you haven't filled out all the required fields. The button has reduced opacity until able to create a ticket.

- Changed api route for getting priorities and statuses as it was wrong in the documentation.
- Basic responsiveness across different desktop sizes.
- Included visual identity, including color palette, typography and logo.
- All buttons have dynamic animations for intuitiveness.
- Applied visual hierarchy based on size, text size and colors.
- Prioritized intuitive user flow while designing interface.

# What you would improve or add given more time
- Fully responsive layout across desktop, mobile and tablet.
- Filter function, ex. Sort by priority.
- Stylize table, add rounded corners and change color for table headers.
- Make table always contain 10 rows per page, even if values are empty.
- Validation on subject. Require stricter format for consistency, ex. Capital letter at the beginning of sentence and dot at the end.
- Reduce loading time when getting api data or make a loading screen to wait for data.
- Login screen.
- Add error messages, ex. When creating a ticket if user clicks on subject and clicks out leaving it empty make it red and add text explaining that you need to include a subject.
