# SiteProbe · Catch a broken checkout link

[Watch the 36-second film](https://kujo-siteprobe-5c4f78d.devio-digital.workers.dev/) or inspect [the recorded fields](proof.json).

## Reproduce the check

From this directory with Kujo 1.11.0, Node, FFmpeg and ffprobe installed, run

```sh
export KUJO_BIN="$(command -v kujo)"
node check.mjs
```

The Kujo demo serves a cart on a temporary loopback port. It uses the same CLI entrypoint as the siteprobe launcher. Each crawl reads up to three pages with the error threshold enabled. The first returns exit 1 and reports HTTP 404. The scripted agent edit in demo.kujo swaps two letters in the cart HTML. The second crawl returns exit 0 and records HTTP 200 for /checkout. SiteProbe reads the site. It never edits the page or submits an order.

The harness validates both runs, stops the preview, then compares the saved runs. It removes the ephemeral origin from the selected fields and checks them against proof.json. Only use the private network option for a trusted local fixture like this one. The film typesets the recorded results and uses $URL for the temporary cart address. There is no live model in the replay.

## Production

The [Lens Bloodshot caliper](https://github.com/kujolang/lens/tree/main/docs/media/lens) frames the reversed letters in the link report. The [SiteProbe artwork](https://kujolang.ai/images/siteprobe-website-crawler-14da624e9418.webp), Departure Mono and Kujo logo come from the website. Nine ElevenLabs Siren v4 cues play over an original Sound score.

Run npm ci and bash render.sh preview for stills. Restore the private takes directory before running bash render.sh for the full export. Run node check.mjs before publishing with bash share/deploy.sh.
