# Source from the dispatcher and its fixed-output job.
# Only untracked, timestamped debug transcripts are exempt; never ignore
# modifications to tracked files, even tracked transcripts.
dispatch_worktree_safe() {
    local changes line
    local pattern='^\?\? debug/[a-zA-Z0-9_-]+-[0-9]{8}T[0-9]{6}Z-[a-zA-Z0-9]{6}\.ts$'
    changes=$(git -C "$core" status --porcelain --untracked-files=all) || return 1
    [[ -n "$changes" ]] || return 0
    while IFS= read -r line; do
        [[ "$line" =~ $pattern ]] || return 1
    done <<< "$changes"
}
