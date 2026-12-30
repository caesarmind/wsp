// See LICENSE.txt for license information.

package human

import (
	"time"

	"github.com/workspace/workspace/server/public/shared/mlog"
)

type LogEntry struct {
	Time    time.Time
	Level   string
	Message string
	Caller  string
	Fields  []mlog.Field
}
