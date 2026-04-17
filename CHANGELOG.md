# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-04-17

### Added
- Initial release of `opencode-sound-alert`
- Sound notifications for `session.idle` — plays `Windows Notify System Generic.wav` (soft ding-dong, Copilot-style)
- Sound notifications for `permission.asked` — plays `Windows Notify Messaging.wav` (friendly attention tone)
- Sound notifications for `session.error` — plays `Windows Notify.wav` (firm but not critical)
- Fallback to dual-tone `[console]::beep` when WAV playback is unavailable
- Plugin ID exported as `opencode-sound-alert` for correct display in `/status`
