// See LICENSE.txt for license information.

package app

type MentionParser interface {
	ProcessText(text string)
	Results() *MentionResults
}
