# Security Policy

The templates here become the first files of new repositories, so a problem in one is copied into every monorepo started from it. We want to hear about them.

## Supported versions

Only the templates on `main` and under the tag of the latest Axle release get security fixes.

## Reporting a vulnerability

Please don't report security problems in public issues, pull requests or discussions. Use GitHub's private reporting instead: open the repository's **Security** tab and click **Report a vulnerability**. Only the maintainers can see the report.

Include:

- what you found, and the template and package manager you found it with
- the steps that reproduce it
- what an attacker could do with it

A problem in Axle itself, in `axle create`, its cache or `axle-server`, belongs in [Axle's repository](https://github.com/axle-rs/axle/security).

## What to expect

You'll get a reply within a week. We'll confirm the problem, tell you how we plan to fix it, and keep you updated until the fix is released. We then publish a security advisory, and credit you in it unless you'd rather stay anonymous. Please give us the chance to release a fix before you make the problem public.
