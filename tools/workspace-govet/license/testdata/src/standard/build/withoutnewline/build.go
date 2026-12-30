//go:build !blah

package withoutnewline // want "Must be an empty line between the build directive and the license"

func Build() {}
