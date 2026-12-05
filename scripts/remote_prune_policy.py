"""Remote static-file cleanup policy used by the LWS deploy workflow."""

import re

# Keep only the exact five Arabic promo page files. Descendants of a promo
# route are not automatically protected: obsolete nested pages are removable.
_ARABIC_PROMO_FILE = re.compile(
    r"^ar/(?:code-promo-1xbet|code-promo-linebet-senegal|code-promo-melbet|bonus-888starz|bonus-888starz-btts221)(?:\.html|/index\.html)?$"
)


def select_remote_orphans(tree, tree_files, previous_files, current_files):
    """Return safe deletion candidates for one content tree.

    Arabic is intentionally restricted to the five current promo routes. Old
    Arabic files are removed even if they still appear in the previous deploy
    manifest; the .htaccess allowlist already returns 404 for those routes.
    Other trees keep the conservative previous-or-current manifest rule.
    """
    previous = set(previous_files)
    current = set(current_files)
    files = set(tree_files)

    if tree == "ar/":
        return sorted(
            path for path in files
            if path not in current and not _ARABIC_PROMO_FILE.fullmatch(path)
        )

    known = previous | current
    return sorted(path for path in files if path not in known)
