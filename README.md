# Leegality Assessment - Product Listing

Product listing and product detail page using the DummyJSON products api (https://dummyjson.com/docs/products).

Built with React 19 and React Router 8 (createBrowserRouter) on Vite 8. Styling is plain css. No ui library is used.

## Setup

Node 22 or above is needed.

```
git clone https://github.com/workwithdev45/Leegality_assessment.git
cd Leegality_assessment
npm install
npm run dev
```

Open http://localhost:5173

For production build run `npm run build`.

## Assumptions

- Total products are only 194. So I am fetching all of them in one call with `limit=0` and using `select` to get only the fields needed for the card.
- Brand list changes based on the selected category. If no category is selected then all brands are shown.
- Selected brands are cleared when category is changed because old brands mostly won't be there in new category.
- Brand filter is multi select. Product is shown if it matches any one of the selected brands.
- Many products (mostly groceries) don't have a brand in the api. These are shown normally but get hidden once any brand is selected.
- Api gives prices in USD. They are converted to rupees with a fixed rate of 1 USD = ₹85 and shown without paise. Price filter also works in rupees.
- Min and max price both are inclusive. A small message is shown below the inputs if min is more than max.

## Approach

### Filters in url

All filters are stored in the url query params instead of useState. Example:

```
/?category=smartphones&brand=Apple&brand=Samsung&min=50000&page=2
```

Main reason was the requirement that filters should stay when user comes back from detail page. Filters are in the url so going back to the listing gives the same filters. Page refresh also keeps them and the link can be shared.

`useFilters` hook reads and updates them. `page` is removed from url whenever any filter changes so it goes back to page 1.

Small ui things like mobile filter toggle and selected image in gallery are kept in local `useState` of that component only.

### Filtering on client side

The api supports category filter but not price or brand. If I use limit and skip from the api and then filter price/brand on that page then the page will have less items (sometimes 0). Brand list will also have only the brands from that page.

So only category goes to the api. Price and brand filter along with pagination are done on the frontend on the full list.

### Api calls

- All api calls are in `api.js`.
- Responses are cached in an object. Coming back from detail page doesn't call the api again.

### Back button

Back button on detail page goes back in history so the listing opens with the same url and filters. If the detail page is opened directly from a link then it goes to /.

### Loading and errors

- Placeholder cards are shown while products load.
- Error message with "Try again" button if api fails.
- Message with "Clear filters" button if no products match the filters.
- Wrong product id shows product not found message.

## Improvements if I had more time

- Sorting by price / rating
- Search using /products/search
- If products were more then filtering should be done on backend. DummyJSON doesn't support it so would need a different api.
- Use React Query instead of my own cache
- Unit tests for filter logic and hooks
- Few tests with React Testing Library for filter -> detail -> back flow
- Keep scroll position when coming back to listing
- Price range slider
- Better accessibility
