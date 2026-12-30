// See LICENSE.txt for license information.

export function verifyPluginMarketplaceVisibility(shouldBeVisible) {
    cy.uiOpenSwitchProductMenu().within(() => {
        if (shouldBeVisible) {
            // * Verify Marketplace button should exist
            cy.findByText('App Marketplace').should('exist');
        } else {
            // * Verify Marketplace button should not exist
            cy.findByText('App Marketplace').should('not.exist');
        }
    });
}
