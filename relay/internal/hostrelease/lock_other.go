//go:build !unix

package hostrelease

func lockDir(dir string) (unlock func(), err error) {
	return nil, fail(CodeIO, "the host release lock needs flock, which this system lacks")
}
