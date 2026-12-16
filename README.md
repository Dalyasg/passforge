<p align="center"><img src="logo.png" alt="Dalia Alotibi" width="380"></p>

# 🔐 PassForge | مصنع كلمات المرور

A privacy-first password strength tester and passphrase generator for cybersecurity awareness sessions.

**▶ Open the tool:** https://dalyasg.github.io/passforge/

## Strength analysis
- Estimates **entropy (bits)** from length and character pools, including Arabic letters
- Penalises **common passwords**, keyboard/number sequences, repeated characters and the `Word1234` pattern
- Converts entropy into an **offline crack-time** estimate (10¹⁰ guesses/s)
- Seven visible checks, so learners see *why* a password is weak

## Passphrase forge
- Generates `Comet-Lantern-Oasis-Velvet-42` style passphrases
- Uses `crypto.getRandomValues` (cryptographically secure randomness)
- One click sends a generated phrase to the tester, a nice "aha" moment in class

🔒 Runs 100% in the browser. No network calls, so nothing typed is ever sent anywhere.

## Project structure
```
index.html      markup
css/style.css   styles (brand palette, RTL/LTR layout)
js/i18n.js      Arabic/English interface switch
js/app.js       application logic
```

---
Built by **Dalia Alotibi** · Cybersecurity Trainer
