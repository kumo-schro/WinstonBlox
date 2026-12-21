# WinstonBlox

[Play the game](https://is.gd/winstonblox)

Run `bun install --frozen-lockfile` and `bun run dev` for local development.
Use Node 22.12+ and Git. In a new clone, enable automatic builds once with
`git config --local core.hooksPath .githooks`.

Commit game changes normally, then push to main. The pre-commit hook builds
the staged files into docs/ and GitHub Pages publishes that directory.
Local saves, GitHub web edits and commits made with hooks disabled skip
the build. To refresh a stale build, run `.githooks/pre-commit`, commit
the generated changes and push. Keep docs/ for generated public files only.
