# Contributing to opencode-sound-alert

Thank you for your interest in contributing! 🎉

## Getting Started

1. **Fork** the repository on GitHub
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/erielmiquilino/opencode-sound-alert.git
   cd opencode-sound-alert
   ```
3. Install dependencies (requires [Bun](https://bun.sh)):
   ```bash
   bun install
   ```

## Making Changes

- All plugin logic lives in [`src/index.ts`](src/index.ts)
- Follow the existing code style (TypeScript, no build step required)
- Keep the plugin lightweight — it runs in the OpenCode Bun runtime

## Testing Locally

Copy the plugin to your OpenCode plugins directory and restart OpenCode:

```powershell
# Windows
Copy-Item src\index.ts "$env:USERPROFILE\.config\opencode\plugins\opencode-sound-alert.ts"
```

Then open OpenCode, run `/status`, and verify `opencode-sound-alert` appears in the plugins list.

To test sounds without restarting OpenCode:

```powershell
$play = { param($f) (New-Object Media.SoundPlayer "$env:WINDIR\Media\$f").PlaySync() }
& $play "Windows Notify System Generic.wav"
& $play "Windows Notify Messaging.wav"
& $play "Windows Notify.wav"
```

## Submitting a Pull Request

1. Create a feature branch: `git checkout -b feat/my-change`
2. Commit your changes with a clear message (conventional commits preferred)
3. Push to your fork and open a PR against `main`
4. Describe **what** you changed and **why**

## Reporting Issues

- Open an issue at https://github.com/erielmiquilino/opencode-sound-alert/issues and include:
- OpenCode version (`opencode --version`)
- Windows version
- What you expected vs what happened
- Any error output from OpenCode logs

## Adding Support for Other Operating Systems

This plugin currently targets **Windows 10/11** only.  
PRs adding macOS (`afplay`) or Linux (`paplay`/`aplay`) support are very welcome!  
The `playSound()` function is the right place to branch on `process.platform`.

## Code of Conduct

Be kind, constructive, and respectful. This is a community project.
