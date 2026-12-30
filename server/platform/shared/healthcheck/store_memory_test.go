package healthcheck

import "testing"

func TestMemoryStore(t *testing.T) {
	t.Parallel()

	TestFindingStore(t, func(*testing.T) FindingStore {
		return NewMemoryStore()
	})
}
