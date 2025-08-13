# Getting Started with Create React App

# fgrid

A front-end application that calls a backend service for a Fibonacci grid.
The backend is a 50x50 matrix filled with zeros, which provides the following API:

* PUT /grid/click {"x":11,"y":11} – to be called when the user clicks a cell.
    - increments the value of the cell, with coordinates x and y.
    - increments the values of the whole row with y coordinate.
    - increments the values of the whole column with x coordinate.
    - scans the matrix for the 5 consecutive Fibonacci numbers (e.g. 0,1,1,2,3 or 2,3,5,8,13, etc.) and replace them with zeros, once detected.
* GET /grid/matrix - returns the matrix as the 2d JSON array of integers.

The front end application renders the matrix using the data fromm the GET /grid/matrix endooint and allows to click on any cell, calling PUT /grid/click. 

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.