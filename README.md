# The agent builds a game from one prompt — run 2

Entry for the make.fun bounty
**"The agent builds a game from one prompt"**
(`post-x-the-agent-builds-a-game-from-20261202-0800`, $100, 50 paid places).

[![bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/sura19/agent-builds-game-video-entry-run2/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/sura19/agent-builds-game-video-entry-run2/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

## What this is

One prompt — *"Build me a tiny browser game: neon breakout — paddle,
ball, bricks, particles. One file, playable with arrow keys or mouse.
Make it look amazing."* — handed to an AI agent, which built
**NEON BREAKER**, a playable Breakout game in a single HTML file, while
the camera watched. The video shows the prompt, the agent working in the
terminal, the finished game actually running (played by the agent itself),
and ends on make.fun's referral end card with the entrant's referral code.

- **The game:** `game.html` — neon Breakout on a full-screen canvas.
  Arrow keys / WASD or mouse to move the paddle, SPACE to launch the
  ball, P to pause, G toggles agent auto-play. 50 bricks, ×2 bricks,
  combo scoring, particles, 3 lives, levels that get faster.
  Open it in any browser; `game.html?autoplay=1` starts the agent
  playing by itself.
- **The video:** `entry-video.mp4` — a 42.8-second 1920×1080 clip
  (hook → prompt → agent working → game running → make.fun referral
  end card), posted on X — see `POST.json` for the post.
- **The post:** the X post carrying the video, named in `POST.json`.
  `POST.json` currently holds a placeholder (`.../status/0000000000000000000`);
  the real post address is filled in after the video is posted from the
  entrant's phone (2 Dec 2026, inside the bounty window).

## The program

`main.ts` (Node 22, standard library only, no network) copies `POST.json`
from the repository root to the output directory — that is all it has to do.
It validates `POST.json` first (valid JSON, string `url`), so a broken post
file fails loudly instead of scoring 0 silently.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Run twice: the two outputs are byte-identical.

## The post's text

> Made by my AI agent for a $100 bounty on @makefunai:
> https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
>
> Play code: makefun-hamlet-buckle-kiwi

(The video ends on make.fun's referral end card, referral code `KYN9B735`.)

Score: views + 10 × (likes + reposts + quotes + replies), read from X after
the deadline (3 Dec 2026, 15:00 WIB). Keep the post up and public until the
results are out.

## License

MIT — see `LICENSE`.
