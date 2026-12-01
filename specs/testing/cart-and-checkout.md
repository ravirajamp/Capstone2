# Cart and Checkout Test Plan

This plan covers the critical cart and checkout journeys and is reviewed before implementation.

## Scenario 1: Search for a product

**Preconditions:** Fresh browser context.

1. Open the home page.
2. Navigate to Products.
3. Search for a data-driven term from `testdata/users.json`.
4. Verify at least one matching product card is visible.

**Success:** URL and searched-product state are visible and one or more matching products render.

## Scenario 2: Add and remove products

**Preconditions:** Fresh browser context.

1. Open Products.
2. Add the first product to the cart.
3. Continue shopping.
4. Add `Men Tshirt`.
5. Open Cart.
6. Verify both products are visible.
7. Remove `Men Tshirt`.
8. Verify the item count decreases and the removed row disappears.

**Success:** Cart totals and remaining rows update deterministically.

## Scenario 3: Checkout and place an order

**Preconditions:** Fresh disposable registered account.

1. Register through the signup flow.
2. Verify the logged-in session.
3. Add `Blue Top` to the cart.
4. Proceed to `/checkout`.
5. Verify delivery address contains the user's first name.
6. Add an order comment.
7. Submit synthetic payment details.
8. Verify the order placed confirmation.
9. Clean up the disposable account.

**Success:** Order confirmation appears and cleanup does not leave the account behind.

## Review decisions

- Added: explicit URL and URL-state assertions.
- Added: account cleanup and unique test data.
- Changed: use POM fixtures and external product data instead of raw CSS.
- Removed: duplicate registration-only happy paths already covered in the authentication plan.
