//go:build !blah
// See ENTERPRISE-LICENSE.txt and SOURCE-CODE-LICENSE.txt for license information.

package withoutnewline // want "Must be an empty line between the build directive and the license"

func Build() {}
