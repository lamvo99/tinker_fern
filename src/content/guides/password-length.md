---
title: 'How long should a password be?'
seoTitle: 'How Long Should a Password Be?'
description: 'Length beats clever substitutions. Compare entropy, passphrases, reuse, managers and the real reasons passwords get compromised.'
category: workflow
relatedTools: ['password-generator', 'hash-generator', 'uuid-generator']
reviewed: '2026-12-07'
order: 17
---

A password’s strength is not a feeling. It is a function of how many guesses an attacker needs, how fast they can try, and whether the password has already appeared in a breach. Length helps because every extra random character multiplies the search space. Clever substitutions help much less than most people expect.

## Length versus complexity

If a password is chosen randomly from an alphabet of 62 characters, each character adds about 5.95 bits of entropy. A 12-character random password has roughly 71 bits; a 16-character one has about 95 bits. That difference is enormous.

Human-chosen substitutions do not add the same value. Replacing `a` with `@` or `e` with `3` follows a pattern that cracking tools already model. `P@ssw0rd!` is not meaningfully stronger than `Password1!`; both are built from a dictionary word plus common decorations.

The better rule is:

- Use a **randomly generated** password or passphrase.
- Make it **long enough** for the threat model.
- Never reuse it across sites.
- Store it in a password manager.

## How long is long enough?

There is no single number for every account. A reasonable starting point:

| Account type                      | Suggested length                                   |
| --------------------------------- | -------------------------------------------------- |
| Low-risk forum or newsletter      | 12+ random characters                              |
| Email, banking, work SSO          | 16+ random characters                              |
| Passphrase for a password manager | 4–6 random words                                   |
| Wi-Fi or shared device PIN        | Device-specific; never reuse an important password |

For a password manager’s master password, a randomly chosen passphrase is often easier to type and remember than a dense string of symbols. Four random words from a large list can carry more entropy than a short “complex” password.

## What actually causes breaches

Most account compromises do not come from a supercomputer guessing a 20-character string. They come from:

- **Reuse.** One breached site exposes the same password on another.
- **Phishing.** The user types the password into the wrong domain.
- **Credential stuffing.** Automated attempts with leaked email/password pairs.
- **Poor recovery flows.** An attacker resets the account through email or support.
- **Server-side failures.** A service stores passwords badly and leaks them.

A longer password helps against offline guessing after a breach. It does not help if the password is reused or phished.

## Password managers and passphrases

A password manager solves two problems at once: it generates high-entropy passwords and it removes the need to remember every one. The remaining secret is the master password. Protect it with a long passphrase, enable two-factor authentication on the manager account, and keep an offline recovery copy.

If a manager is not available, use a repeatable passphrase method rather than the same password everywhere. Never derive a site password by appending the site name to a common base; that pattern is easy to model.

## Hashing is not the user’s job

A website should store passwords with a slow, salted password hash such as Argon2id, scrypt or bcrypt. It should never store them encrypted or with a fast hash such as SHA-256. The user cannot verify this from the outside, which is why password reuse is risky even on sites that look reputable.

The [hash generator](/tools/hash-generator) is for checksums and debugging, not for storing passwords. If you are building an application, use the platform’s password-hashing library and follow its parameters.

## Two-factor authentication

A password is one factor. A time-based one-time code, a passkey or a hardware key adds another. Prefer passkeys where offered; they are phishing-resistant because the credential is bound to the origin. SMS codes are better than nothing but are vulnerable to SIM swapping and interception.

## A practical checklist

1. Generate at least 16 random characters for important accounts.
2. Use a unique password for every site.
3. Store it in a password manager with a strong master passphrase.
4. Turn on two-factor authentication, preferably a passkey or hardware key.
5. Check breach notifications and change exposed passwords.
6. Never send a password in chat or email.
7. Do not use personal dates, names or keyboard patterns.

The [password generator](/tools/password-generator) creates random passwords locally with the Web Crypto API and never stores them. Use it to generate, then save the result directly in your manager.

Further reading: NIST SP 800-63B for authentication guidance and the OWASP Password Storage Cheat Sheet.
