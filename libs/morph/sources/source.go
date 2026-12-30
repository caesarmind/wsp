package sources

import (
	"github.com/workspace/morph/models"
)

type Source interface {
	Migrations() (migrations []*models.Migration)
}
