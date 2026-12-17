"""Render the Box Culvert method WebPs from a fixed isometric site model."""

from pathlib import Path
from subprocess import run

ASSETS = Path(__file__).resolve().parents[1] / "src/assets/method"
STAGES = (
    "demolition",
    "diversion",
    "bedding",
    "monolith",
    "wiremesh",
    "pour",
    "approach-rebar",
    "approach-slab",
    "wing-foundation-rebar",
    "wing-foundation",
    "wing-wall-rebar",
    "wing-wall",
    "backfill",
    "finished",
)

# Model units are illustrative. Each precast box has a near-square opening.
LEFT, RIGHT = 4.6, 12.9
LEFT_SHOULDER, RIGHT_SHOULDER = 2.15, 15.35
BOX_LEFT, BOX_RIGHT = LEFT + 0.25, RIGHT - 0.25
CHANNEL_CENTER = (LEFT + RIGHT) / 2
JOINT_HALF_WIDTH = 0.035
SITE_WIDTH = 19.0
INLET, OUTLET = 6.1, 10.0
BED, ROOF = 0.22, 4.26
WATER = 0.28
BANK = 4.40
CONCRETE = "#d5e1e5"
CONCRETE_SIDE = "#acbfca"
ROAD = "#adbcc5"
STEEL = "#466576"
TAN = "#d5ac76"
GRASS = "#a9c7a5"


def screen(point):
    x, y, z = point
    return f"{458 + 41 * x - 10 * y:.2f},{160 + 10 * x + 20 * y - 31 * z:.2f}"


class Scene:
    def __init__(self):
        self.shapes = []

    def polygon(self, points, fill, stroke="none", width=1):
        coords = " ".join(map(screen, points))
        self.shapes.append(
            f'<polygon points="{coords}" fill="{fill}" stroke="{stroke}" stroke-width="{width}"/>'
        )

    def line(self, points, color, width=1.5):
        coords = " ".join(map(screen, points))
        self.shapes.append(
            f'<polyline points="{coords}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'
        )

    def plane(self, x1, x2, y1, y2, z, color):
        self.polygon([(x1, y1, z), (x2, y1, z), (x2, y2, z), (x1, y2, z)], color)

    def block(self, x1, x2, y1, y2, bottom, top, colors):
        upper, side, front = colors
        self.polygon(
            [(x2, y1, bottom), (x2, y2, bottom), (x2, y2, top), (x2, y1, top)], side
        )
        self.polygon(
            [(x1, y2, bottom), (x2, y2, bottom), (x2, y2, top), (x1, y2, top)], front
        )
        self.plane(x1, x2, y1, y2, top, upper)

    def mesh(self, x1, x2, y1, y2, z, across=8, along=7):
        for index in range(across + 1):
            x = x1 + (x2 - x1) * index / across
            self.line([(x, y1, z), (x, y2, z)], STEEL)
        for index in range(along + 1):
            y = y1 + (y2 - y1) * index / along
            self.line([(x1, y, z), (x2, y, z)], STEEL)

    def svg(self):
        shapes = "".join(self.shapes)
        return f'<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="710" viewBox="0 0 1440 710"><rect width="1440" height="710" fill="#eaf4fd"/>{shapes}</svg>'


def site(scene):
    scene.block(0, SITE_WIDTH, 0, 16, -0.50, 0, ("#dec092", "#c7a16b", "#e3bd8a"))
    scene.block(0, LEFT_SHOULDER, 0, 16, 0, BANK, (GRASS, "#c9a16e", "#ecc798"))
    scene.polygon(
        [
            (LEFT_SHOULDER, 0, BANK),
            (LEFT, 0, 0),
            (LEFT, 16, 0),
            (LEFT_SHOULDER, 16, BANK),
        ],
        "#c9a16e",
    )
    scene.polygon(
        [(LEFT_SHOULDER, 16, 0), (LEFT, 16, 0), (LEFT_SHOULDER, 16, BANK)],
        "#ecc798",
    )
    scene.plane(LEFT, RIGHT, 0, 16, WATER, "#70c1de")
    for x, y in [
        (6.5, 1.8),
        (10.8, 3.5),
        (6.7, 5.1),
        (6.6, 11.5),
        (10.7, 12.0),
        (6.9, 14.4),
        (10.9, 14.5),
    ]:
        scene.line([(x, y, WATER), (x, y + 1.1, WATER)], "#d5f4ff", 2.0)
        scene.line(
            [
                (x - 0.12, y + 0.88, WATER),
                (x, y + 1.1, WATER),
                (x + 0.12, y + 0.88, WATER),
            ],
            "#d5f4ff",
            2.0,
        )
    # The near bank hides the water behind its inner face in this projection.
    scene.polygon(
        [
            (RIGHT, 0, 0),
            (RIGHT_SHOULDER, 0, BANK),
            (RIGHT_SHOULDER, 16, BANK),
            (RIGHT, 16, 0),
        ],
        "#d7b485",
    )
    scene.polygon(
        [(RIGHT, 16, 0), (RIGHT_SHOULDER, 16, 0), (RIGHT_SHOULDER, 16, BANK)],
        "#ecc798",
    )
    scene.block(
        RIGHT_SHOULDER, SITE_WIDTH, 0, 16, 0, BANK, (GRASS, "#c9a16e", "#ecc798")
    )


def diversion(scene, bedding):
    start, end, split = 5.8, 10.4, CHANNEL_CENTER
    scene.plane(split, RIGHT, start, end, WATER + 0.01, "#e5c697")
    if bedding:
        scene.block(
            split + 0.14,
            RIGHT - 0.09,
            INLET,
            OUTLET,
            WATER,
            WATER + 0.12,
            (CONCRETE, CONCRETE_SIDE, "#bccdd5"),
        )
    timbers = ("#bd935d", "#9d6d44", "#b28150")
    scene.block(split - 0.12, split + 0.04, start, end, WATER, 1.04, timbers)
    scene.block(split, RIGHT, start - 0.1, start + 0.05, WATER, 1.04, timbers)
    scene.block(split, RIGHT, end - 0.04, end + 0.12, WATER, 1.04, timbers)
    for index in range(12):
        y = start + (end - start) * index / 12
        scene.line(
            [(split - 0.12, y, WATER + 0.12), (split - 0.12, y, 1.04)], "#8d643e", 1.0
        )
    for y in (start + 0.05, end + 0.12):
        for index in range(1, 7):
            x = split + (RIGHT - split) * index / 7
            scene.line([(x, y, WATER + 0.08), (x, y, 1.04)], "#8d643e", 1.0)


def monolith(scene, left, right, lift=0, old=False):
    low, high = BED + lift, ROOF + lift
    inside_left, inside_right = left + 0.32, right - 0.32
    inside_bottom, inside_top = low + 0.32, low + 3.72
    scene.block(
        left,
        right,
        INLET,
        OUTLET,
        low,
        high,
        ("#a6b1b3" if old else CONCRETE, "#85989f", "#9aabaf" if old else "#e2eaee"),
    )
    y = OUTLET + 0.006
    if old:
        scene.polygon(
            [
                (inside_left, y, inside_bottom),
                (inside_right, y, inside_bottom),
                (inside_right, y, inside_top),
                (inside_left, y, inside_top),
            ],
            "#264556",
            "#698692",
            2,
        )
    else:
        chamfer = 0.25
        opening = [
            (inside_left + chamfer, y, inside_bottom),
            (inside_right - chamfer, y, inside_bottom),
            (inside_right, y, inside_bottom + chamfer),
            (inside_right, y, inside_top - chamfer),
            (inside_right - chamfer, y, inside_top),
            (inside_left + chamfer, y, inside_top),
            (inside_left, y, inside_top - chamfer),
            (inside_left, y, inside_bottom + chamfer),
        ]
        center_x = (inside_left + inside_right) / 2
        center_z = (inside_bottom + inside_top) / 2
        recess = [
            (
                center_x + (x - center_x) * 0.68 + 0.23,
                y,
                center_z + (z - center_z) * 0.68 + 0.20,
            )
            for x, _, z in opening
        ]
        scene.polygon(recess, "#192e38")
        for index, color in enumerate(
            (
                "#a7b8be" if lift else "#67aebe",
                "#76939b",
                "#546a73",
                "#455b64",
                "#364b54",
                "#4c626a",
                "#657b82",
                "#829ba3",
            )
        ):
            next_index = (index + 1) % len(opening)
            scene.polygon(
                [
                    opening[index],
                    opening[next_index],
                    recess[next_index],
                    recess[index],
                ],
                color,
            )
        scene.polygon(opening, "none", "#738a93", 1.4)
        if not lift:
            scene.plane(
                inside_left + chamfer,
                inside_right - chamfer,
                OUTLET,
                OUTLET + 0.27,
                inside_bottom,
                "#67aebe",
            )
    if old:
        for x, y in [(7.45, 6.9), (8.9, 7.45), (10.0, 8.45)]:
            scene.line(
                [
                    (x, y, high + 0.01),
                    (x + 0.15, y + 0.34, high + 0.01),
                    (x - 0.05, y + 0.61, high + 0.01),
                ],
                "#687d84",
                2,
            )


def culvert_pair(scene, right_lift=0):
    monolith(scene, BOX_LEFT, CHANNEL_CENTER - JOINT_HALF_WIDTH)
    monolith(scene, CHANNEL_CENTER + JOINT_HALF_WIDTH, BOX_RIGHT, lift=right_lift)


def machine(scene, x, y, target, mode):
    tracks = ("#334f5c", "#263d48", "#2d4655")
    scene.plane(x - 0.85, x + 0.84, y - 0.59, y + 0.59, BANK, "#718e77")
    for offset in (-0.32, 0.32):
        scene.block(
            x - 0.70,
            x + 0.70,
            y + offset - 0.14,
            y + offset + 0.14,
            BANK,
            BANK + 0.20,
            tracks,
        )
    scene.block(
        x - 0.48,
        x + 0.48,
        y - 0.28,
        y + 0.28,
        BANK + 0.16,
        BANK + 0.26,
        tracks,
    )
    scene.block(
        x - 0.37,
        x + 0.36,
        y - 0.23,
        y + 0.25,
        BANK + 0.22,
        BANK + 0.72,
        ("#eeb650", "#b77529", "#d49538"),
    )
    scene.polygon(
        [
            (x - 0.3, y + 0.25, BANK + 0.46),
            (x - 0.03, y + 0.25, BANK + 0.46),
            (x - 0.03, y + 0.25, BANK + 0.68),
            (x - 0.3, y + 0.25, BANK + 0.68),
        ],
        "#344e5b",
    )
    tx, ty, tz = target
    if mode == "pump":
        # The concrete hose begins at the machine on the bank.
        scene.line(
            [
                (x, y, BANK + 0.66),
                (x - 0.7, y, 6.25),
                (10.5, 6.7, 6.25),
                (tx, ty, tz + 0.75),
                target,
            ],
            "#587385",
            6,
        )
        return
    if mode == "crane":
        tip = (tx, ty, BANK + 2.62)
        scene.line([(x, y, BANK + 0.61), tip], "#9c652c", 10)
        scene.line([(x, y, BANK + 0.65), tip], "#f4bf58", 6)
        hook = (tx, ty, tz + 0.58)
        scene.line([tip, hook], "#405864", 2)
        scene.line(
            [(tx - 0.53, ty + 0.35, tz), hook, (tx + 0.53, ty - 0.35, tz)],
            "#405864",
            2.4,
        )
        return
    bend = ((x + tx) / 2, (y + ty) / 2, max(BANK + 0.92, tz + 0.85))
    scene.line([(x, y, BANK + 0.64), bend, target], "#9c652c", 10)
    scene.line([(x, y, BANK + 0.64), bend, target], "#f4bf58", 6.5)
    if mode == "breaker":
        scene.line([target, (tx, ty, tz - 0.28)], "#394f5b", 5)
    else:
        scene.block(
            tx - 0.19,
            tx + 0.18,
            ty - 0.12,
            ty + 0.15,
            tz - 0.20,
            tz,
            ("#556e79", "#334953", "#435c67"),
        )


def wings(scene, stage, inlet):
    corners = (INLET, INLET - 2.4) if inlet else (OUTLET, OUTLET + 2.4)
    anchor, tip = corners
    root_height, tip_height = ROOF - 0.12, 1.62
    for center, shift in [(LEFT + 0.28, -1.28), (RIGHT - 0.30, 1.28)]:
        base = [
            (center - 0.36, anchor, BED),
            (center + 0.36, anchor, BED),
            (center + shift + 0.36, tip, BED),
            (center + shift - 0.36, tip, BED),
        ]
        scene.polygon(base, "#a8bac5" if stage >= 9 else "#d6b68b")
        if stage == 8:
            for delta in (-0.23, -0.07, 0.09, 0.24):
                scene.line(
                    [
                        (center + delta, anchor, BED + 0.04),
                        (center + shift + delta, tip, BED + 0.04),
                    ],
                    STEEL,
                )
            for index in range(1, 9):
                f = index / 9
                y = anchor + (tip - anchor) * f
                x = center + shift * f
                scene.line(
                    [(x - 0.34, y, BED + 0.04), (x + 0.34, y, BED + 0.04)], STEEL
                )
        elif stage == 10:
            for index in range(9):
                f = index / 8
                y = anchor + (tip - anchor) * f
                x = center + shift * f
                height = root_height + (tip_height - root_height) * f
                scene.line([(x - 0.08, y, BED), (x - 0.08, y, height)], STEEL, 2)
                scene.line([(x + 0.08, y, BED), (x + 0.08, y, height)], STEEL, 2)
                scene.line([(x - 0.08, y, height), (x + 0.08, y, height)], STEEL)
            for height in (0.59, 0.94):
                scene.line(
                    [
                        (center - 0.08, anchor, height),
                        (center + shift - 0.08, tip, height),
                    ],
                    STEEL,
                )
        elif stage >= 11:
            a = (center - 0.13, anchor, root_height)
            b = (center + shift - 0.13, tip, tip_height)
            scene.polygon(
                [(center - 0.13, anchor, BED), (center + shift - 0.13, tip, BED), b, a],
                CONCRETE_SIDE,
            )
            scene.polygon(
                [a, b, (b[0] + 0.27, b[1], b[2]), (a[0] + 0.27, a[1], a[2])], CONCRETE
            )
            scene.polygon(
                [
                    (b[0], tip, BED),
                    (b[0] + 0.27, tip, BED),
                    (b[0] + 0.27, tip, b[2]),
                    b,
                ],
                "#becfd6",
            )


def render(stage):
    scene = Scene()
    site(scene)
    if stage in (1, 2):
        diversion(scene, stage == 2)
    if stage >= 8:
        wings(scene, stage, inlet=True)
    if stage == 0:
        monolith(scene, BOX_LEFT, BOX_RIGHT, old=True)
        machine(scene, 1.15, 5.9, (7.85, 7.25, ROOF + 0.05), "hold")
        machine(scene, 16.6, 9.4, (9.85, 8.9, ROOF + 0.15), "breaker")
    if stage == 3:
        scene.plane(LEFT + 0.10, RIGHT - 0.1, INLET, OUTLET, BED, "#cdd9dd")
        lift = 0.82
        culvert_pair(scene, right_lift=lift)
        machine(
            scene,
            16.6,
            7.7,
            ((CHANNEL_CENTER + BOX_RIGHT) / 2, 7.85, ROOF + lift),
            "crane",
        )
    if stage >= 6:
        for shoulder, box_edge in [
            (LEFT_SHOULDER, BOX_LEFT),
            (RIGHT_SHOULDER, BOX_RIGHT),
        ]:
            scene.plane(shoulder, box_edge, INLET, OUTLET, BANK, "#c6af91")
            scene.polygon(
                [
                    (shoulder, OUTLET, BANK),
                    (box_edge, OUTLET, BANK),
                    (box_edge, OUTLET, BED),
                ],
                "#c6a77e",
            )
    if stage >= 4:
        culvert_pair(scene)
    if stage == 4:
        scene.mesh(
            BOX_LEFT + 0.04, BOX_RIGHT - 0.04, INLET + 0.06, OUTLET - 0.06, ROOF + 0.01
        )
        for x in (5.3, 7.2, 9.2, 11.1, 12.2):
            for y in (6.8, 8.0, 9.3):
                scene.plane(x, x + 0.12, y, y + 0.13, ROOF + 0.02, "#e6c478")
    if stage >= 5:
        scene.plane(BOX_LEFT, BOX_RIGHT, INLET, OUTLET, BANK, ROAD)
    if stage == 5:
        machine(scene, 16.6, 5.5, (9.5, 8.1, BANK), "pump")
    if stage == 6:
        scene.mesh(LEFT_SHOULDER - 0.5, BOX_LEFT, INLET, OUTLET, BANK + 0.02)
        scene.mesh(BOX_RIGHT, RIGHT_SHOULDER + 0.5, INLET, OUTLET, BANK + 0.02)
    if stage >= 7:
        scene.plane(LEFT_SHOULDER - 0.9, BOX_LEFT, INLET, OUTLET, BANK, ROAD)
        scene.plane(BOX_RIGHT, RIGHT_SHOULDER + 0.9, INLET, OUTLET, BANK, ROAD)
    if stage in (11, 12):
        scene.polygon(
            [
                (RIGHT, OUTLET + 0.25, 0),
                (RIGHT_SHOULDER, OUTLET + 0.25, BANK),
                (RIGHT_SHOULDER, OUTLET + 2.05, BANK),
                (RIGHT, OUTLET + 2.05, 0),
            ],
            TAN,
        )
    if stage >= 8:
        wings(scene, stage, inlet=False)
    if stage == 12:
        machine(scene, 16.5, 11.1, (14.45, 11.4, 2.95), "backfill")
    return scene.svg()


if __name__ == "__main__":
    for index, name in enumerate(STAGES):
        target = ASSETS / f"culvert-sequence-{name}.webp"
        run(
            ["magick", "svg:-", "-quality", "88", str(target)],
            input=render(index).encode(),
            check=True,
        )
