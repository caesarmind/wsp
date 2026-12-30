// See License for license information.

package poster

import (
	"github.com/workspace/workspace/server/public/model"
)

// Poster defines an entity that can post DMs and Ephemerals and update and delete those posts
type Poster interface {
	DMer

	// DMWithAttachments posts a Direct Message that contains Message Attachments.
	// Often used to include post actions.
	DMWithAttachments(workspaceUserID string, attachments ...*model.MessageAttachment) (string, error)

	// Ephemeral sends an ephemeral message to a user
	Ephemeral(workspaceUserID, channelID, format string, args ...any)

	// UpdatePostByID updates the post with postID with the formatted message
	UpdatePostByID(postID, format string, args ...any) error

	// DeletePost deletes a single post
	DeletePost(postID string) error

	// DMUpdatePost substitute one post with another
	UpdatePost(post *model.Post) error

	// UpdatePosterID updates the Workspace User ID of the poster
	UpdatePosterID(id string)
}

// DMer defines an entity that can send Direct Messages
type DMer interface {
	// DM posts a simple Direct Message to the specified user
	DM(workspaceUserID, format string, args ...any) (string, error)
}
