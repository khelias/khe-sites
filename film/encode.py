"""The one way the films are encoded, so a film's colours meet its still in the browser."""

import imageio_ffmpeg


def command(source, out, crf):
    """ffmpeg's arguments; source is its input options, frames at 30 a second"""
    colour = "scale=in_range=pc:out_range=tv:out_color_matrix=bt709"
    tags = "-colorspace bt709 -color_primaries bt709 -color_trc iec61966-2-1 -color_range tv"
    rest = "-movflags +faststart -preset slow -g 250"
    ffmpeg = [imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error"]
    return [*ffmpeg, *source, "-vf", colour, "-pix_fmt", "yuv420p", *tags.split(), *rest.split(), "-crf", str(crf), out]
