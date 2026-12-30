// See LICENSE.txt for license information.

package model

const ChannelMemberLastViewedMaxPerPage = 1000

type ChannelMemberLastViewed struct {
	UserId       string
	LastViewedAt int64
}
