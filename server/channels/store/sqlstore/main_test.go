// See LICENSE.txt for license information.

package sqlstore_test

import (
	"flag"
	"os"
	"strconv"
	"testing"

	"github.com/workspace/workspace/server/public/shared/mlog"
	"github.com/workspace/workspace/server/v8/channels/store/sqlstore"
	"github.com/workspace/workspace/server/v8/channels/testlib"
)

var mainHelper *testlib.MainHelper

func TestMain(m *testing.M) {
	flag.Parse()

	if f := flag.Lookup("test.list"); f != nil && f.Value.String() != "" {
		os.Exit(m.Run())
	}

	var parallelism int
	if flag.Lookup("test.fuzz").Value.String() == "" {
		parallelism, _ = strconv.Atoi(flag.Lookup("test.parallel").Value.String())
	}
	runParallel := os.Getenv("ENABLE_FULLY_PARALLEL_TESTS") == "true" && parallelism > 1
	if runParallel {
		mlog.Info("Fully parallel tests enabled", mlog.Int("parallelism", parallelism))
	} else {
		parallelism = 1
	}

	mainHelper = testlib.NewMainHelperWithOptions(nil)
	defer mainHelper.Close()

	sqlstore.InitTest(mainHelper.Logger, parallelism)

	mainHelper.Main(m)
	sqlstore.TearDownTest()
}
