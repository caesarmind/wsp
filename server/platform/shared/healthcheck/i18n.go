// See LICENSE.txt for license information.

package healthcheck

// TranslationId returns id unchanged. `wsgotool i18n extract` harvests literal arguments to
// calls named TranslationId; public/shared/i18n is not imported to keep this package a pure leaf.
func TranslationId(id string) string { return id }
