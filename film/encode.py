"""The one way the films are encoded, so a film's colours meet its still in the browser."""

import subprocess

import imageio_ffmpeg
from PIL import Image

# the page's ground in each theme: the encoder lands two or three steps under these in Chrome, on the ground itself
GROUND = {"light": (245, 245, 241), "dark": (15, 15, 16)}


def command(source, out, crf):
    """ffmpeg's arguments; source is its input options, frames at 30 a second"""
    colour = "scale=in_range=pc:out_range=tv:out_color_matrix=bt709"
    tags = "-colorspace bt709 -color_primaries bt709 -color_trc iec61966-2-1 -color_range tv"
    rest = "-movflags +faststart -preset slow -g 250"
    ffmpeg = [imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error"]
    return [*ffmpeg, *source, "-vf", colour, "-pix_fmt", "yuv420p", *tags.split(), *rest.split(), "-crf", str(crf), out]


def on_ground(pictures, to):
    """a film of transparent pictures and its first picture, once for each theme, at TO-THEME"""
    films = {}
    for i, picture in enumerate(pictures):
        w, h = picture.size
        for theme, colour in GROUND.items():
            page = Image.new("RGBA", (w, h), (*colour, 255))
            page.alpha_composite(picture)
            page = page.convert("RGB")
            if i == 0:
                raw = ["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", "30", "-i", "-"]
                films[theme] = subprocess.Popen(command(raw, f"{to}-{theme}.mp4", 23), stdin=subprocess.PIPE)
                page.save(f"{to}-{theme}-start.webp", quality=82, method=6)
            films[theme].stdin.write(page.tobytes())
    for theme, film in films.items():
        film.stdin.close()
        if film.wait():
            raise SystemExit(f"Error: {to}-{theme}.mp4 was not encoded")
