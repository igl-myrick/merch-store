# Merch Store

#### _A storefront for merchandise._

#### By _**India Lyon-Myrick**_

## Technologies Used

* _Javascript_
* _HTML_
* _CSS_
* _Bootstrap_
* _Webpack_
* _Node.js_
* _React.js_
* _Git_

## Description

_A storefront for selling sports team merchandise. The main page features a list of items available in the store. New items can be added to the shop from a form. When users click on an item on the main page, the page will display the item's details, and the user may purchase items from this page. From the details page, items can also be deleted, edited, or restocked._

_Diagram of planned site:_

![](./src/img/diagram.png)

_Jersey images from Pixabay:_
* _[1](https://pixabay.com/photos/blue-jersey-jersey-cloth-cloth-219936/)_
* _[2](https://pixabay.com/photos/jersey-football-shirt-football-5457146/)_
* _[3](https://pixabay.com/photos/jersey-football-shirt-football-5457103/)_
* _[4](https://pixabay.com/photos/jersey-sports-basketball-chicago-2619330/)_
* _[5](https://pixabay.com/photos/jersey-football-shirt-glasgow-celtic-5457183/)_

## Setup/Installation Requirements

* _You will need Node.js (`https://nodejs.org/en/download/current`) to run the program._

_1: Clone the repository to a folder of choice on your machine (by either using the "Code" button on the GitHub page, or in a terminal application using `git clone https://github.com/igl-myrick/merch-store`)._

_2: Using a terminal application such as Git Bash or Windows Command Prompt, navigate to the top level of the program folder and run `npm install`. This may take some time._

_3: Next, run `npm run build` to build the program._

_4: Once the program is built, run `npm run start` to open and use the program._

## Known Bugs

* _When an item's stock is at zero and the purchase button is disabled, if the user returns to the main page and then opens the item's view again, the purchase button becomes clickable again, allowing items to be bought even if the stock is negative._

## License

_[MIT](/LICENSE.md)_