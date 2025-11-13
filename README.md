Step 1: Creating the React project

I started by creating a new React project.
After setting it up, I opened it in my code editor (VS Code).
This provided the base structure of the project with a src folder, App.jsx, and index.css where I would later add all components and styles.

Step 2: Setting up Tailwind CSS

The next step was adding Tailwind CSS to the project.
I installed all required Tailwind dependencies and configured it properly by updating the Tailwind configuration file so that it scans all the React files for classes.
Then I added the Tailwind directives in the main CSS file.
This made it possible to style every element directly using Tailwind utility classes instead of writing long CSS.

Step 3: Planning the folder structure

After setting up Tailwind, I organized the project into folders for better structure and readability.
I created a components folder for reusable UI parts like the navbar, search bar, and card components.
I also created a pages folder for main screens, such as the Home page.

The structure was kept clean so that every feature had its own file and could be easily managed later.

Step 4: Making the Navbar

I then created a Navbar component that displayed the title of the app at the top.
It had a clean white background, slight shadow for separation, and the text “Meme Dashboard” centered in bold.
This component stayed constant at the top of every page.

Step 5: Creating the Search Bar

Next, I created the SearchBar component.
This was a simple input field placed at the top of the page, just below the navbar.
Initially, it had a smaller width, but I later updated it so that its width matched exactly with the meme grid below it — just like in the YouTube reference video.
It allowed users to type and instantly filter memes based on the text they entered.

Step 6: Designing the Meme Card

After that, I made the Card component.
Each card represented one meme and contained:

The meme image

The meme title or name

A random dummy price (for fun)

A “View Details” button

The cards were styled with rounded corners, subtle shadows, and hover effects for interactivity.
Each meme image had its natural height (not fixed), so the cards had slightly different heights, which gave the design a natural, dynamic layout — just like in the reference video.

Step 7: Displaying all memes in a grid

Once the card was ready, I created a CardGrid component.
This component displayed all the meme cards in a responsive grid layout.
On smaller screens, it showed fewer columns (for example, two), and on larger screens, it automatically increased the number of columns (like three or four).
Tailwind’s grid system made it easy to adjust this without writing any custom CSS.

Step 8: Building the Home page

Then I created a Home page inside the pages folder.
This page was the main part of the app — it handled everything:

Fetching meme data from the API

Storing and managing meme data in React state

Filtering the memes based on the search input

Displaying the search bar and grid together

The layout was centered and restricted to a maximum width so that both the search bar and the grid matched perfectly in width and alignment.

Step 9: Connecting everything together

After building all the components, I connected them inside the main App component.
I imported the Navbar and the Home page, so when the website loaded, it first showed the Navbar at the top and then the main content (search bar + meme cards) below it.

Step 10: Fetching data from the Meme API

Inside the Home page, I used the public ImgFlip Meme API.
When the page loaded, it fetched a list of meme images and stored them in the state.
Then I used the search term entered by the user to filter that data dynamically, so memes appeared or disappeared instantly as they typed.

Step 11: Testing and adjusting the design

After connecting everything, I started the development server and checked how the layout looked.
I compared it with the YouTube video reference and made small adjustments to the spacing, padding, and grid alignment until the UI matched closely.
I also ensured that the search bar width matched exactly with the meme grid’s total width.

Step 12: Final styling and responsiveness

Finally, I fine-tuned the UI using Tailwind classes to ensure:

It looked clean on all screen sizes

The cards adjusted naturally

The hover effects and focus states worked properly

The layout remained centered

Everything was designed using only Tailwind CSS — no external CSS or UI libraries were used.

Step 13: Running the app

After completing the design, I ran the app locally using the development command.
Once it was confirmed that everything was working — memes were loading, search was filtering in real-time, and UI looked good — the project was complete.