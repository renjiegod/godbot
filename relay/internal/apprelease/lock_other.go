//go:build !unix

package apprelease

// lockDir needs flock(2), which only Unix systems have.
func lockDir(dir string) (unlock func(), err error) {
	return nil, fail(CodeIO, "the release lock needs flock, which this system lacks")
}
