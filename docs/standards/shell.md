# Shell standard

## Overview

What lives in `scripts/`, and how it is written.

## Style

Follow the [Google Shell Style Guide](https://google.github.io/styleguide/shellguide.html):

- A `#######` block per function documenting Globals, Arguments, Outputs and Returns.
- Script local constants as `camelCase`.
- `set -euo pipefail`.
- Progress reported as `printf "%b ... \n" "${INFO_PREFIX}"`.

## Conventions

- The work should be encapsulated in a function `main`, with 
- Helpers functions are prefixed `_`.
- Use `*.bash` for bash flavoured scripts and `*.sh` for shell flavoured scripts.
