# Reproduce a test failure on another computer

[简体中文](README.zh-CN.md) · [Set up a relay](../../relay/README.md) · [Back to Godbot](../../README.md)

A file is named `Case.json`. The test reads `case.json`. One checkout can pass while another fails, even at the same Git commit.

## One computer

To try messaging without model keys, use the Go toolchain specified by the root `go.mod` and Node 24. Run from the repository root.

```sh
npm ci
npm run demo:cross-machine
```

The command starts two isolated workbenches, one local relay and two scripted model endpoints. It verifies a remote Bot selection with a local namesake, a retry, a follow-up in the original conversation and file contents in both directions. It removes its temporary workspaces on exit. For the Web picker, install the browser with `npx --no-install playwright-core install chromium` and run `npm run demo:cross-machine -- --browser`.

## Two computers

Use a disposable clone on each machine. You need Node 22 or newer for the sample. Check the same Git commit out on both and run these commands from each repository root.

```sh
git rev-parse --short HEAD
npm --prefix examples/cross-machine test
```

On a case-insensitive filesystem the test passes. On a case-sensitive filesystem it fails with `ENOENT`. The filesystem determines the result. Docker users can reproduce the Linux side with the following command. Extracting an archive avoids inheriting the host filesystem’s case rules through a bind mount.

```sh
git archive HEAD examples/cross-machine | docker run --rm -i -w /tmp/demo node:24-bookworm-slim \
  sh -ec 'tar xf - && npm --prefix examples/cross-machine test'
```

1. Start Godbot on both computers and sign in to the same relay account. Use a visible Bot on each computer and select the local clone as its working directory. For file replies both Bots need compatible workbenches and neither can be bound to a sandbox.
2. In a direct chat, type `@`, select the test Bot by computer name and send the following request.

   > Run git rev-parse --short HEAD and npm --prefix examples/cross-machine test. Return the commit, first failing test and exact error. Attach the test output as test.log. Leave the code unchanged.

3. Check the reply and log in the original chat. Apply the fix from the root of your disposable clone.

   ```sh
   git apply examples/cross-machine/fix.patch
   npm --prefix examples/cross-machine test
   ```

4. Transfer the fix to the other checkout using Git or apply the same patch there. Sending a Bot message does not sync source files. Ask the same Bot to rerun the command. Both tests should now pass. The Docker command reads **committed** files, so run it on the fixed commit.
5. For a shared review, invite the remote Bot to a group. It receives the announcement and recent text since joining. Keep file exchange in direct chat. If you have a paired phone, open the same team and conversation to check the result there.
