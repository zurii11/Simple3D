const BACKGROUND = "#252525"
const FOREGROUND = "#00FF35"
const WIDTH = 800;
const HEIGHT = 800;
const FPS = 60;
const DELTATIME = 1/FPS;
const ctx = canv.getContext("2d");

canv.width = WIDTH;
canv.height = HEIGHT;

function clear()
{
	ctx.fillStyle = BACKGROUND;
	ctx.fillRect(0, 0, WIDTH, HEIGHT);
}

function point({ x, y })
{
	const s = 5;
	ctx.fillStyle = FOREGROUND;
	ctx.fillRect(x - s/2, y - s/2, s, s);
}

// -1...1 -> 0...2 -> 0...WIDTH
function screen({ x, y })
{
	return {
		x: (x + 1) / 2 * WIDTH,
		y: (1 - (y + 1) / 2) * HEIGHT
	};
}

function project({ x, y, z })
{
	return {
		x: x/z,
		y: y/z
	};
}

function translate_z({ x, y, z }, dz)
{
	return { x: x, y: y, z: z + dz };
}

function rotate_xz({ x, y, z }, angle)
{
	const cos = Math.cos(angle);
	const sin = Math.sin(angle);
	return {
		x: x * cos - z * sin,
		y: y,
		z: x * sin + z * cos
	};
}

function line(p1, p2)
{
	ctx.strokeStyle = FOREGROUND;
	ctx.beginPath();
	ctx.moveTo(p1.x, p1.y);
	ctx.lineTo(p2.x, p2.y);
	ctx.stroke();

}

const vertices = [
	{ x: -0.25, y: 0.25,  z: 0.25 },
	{ x: 0.25,  y: 0.25,  z: 0.25 },
	{ x: -0.25, y: -0.25, z: 0.25 },
	{ x: 0.25,  y: -0.25, z: 0.25 },

	{ x: -0.25, y: 0.25,  z: -0.25 },
	{ x: 0.25,  y: 0.25,  z: -0.25 },
	{ x: -0.25, y: -0.25, z: -0.25 },
	{ x: 0.25,  y: -0.25, z: -0.25 }
];

const faces = [
	[0, 1, 3, 2],
	[4, 5, 7, 6],
	[0, 4],
	[1, 5],
	[3, 7],
	[2, 6]
];

let dz = 1;
let angle = 0;

function frame()
{
	//dz += 1*DELTATIME;
	angle += 2*Math.PI*DELTATIME;

	clear();

	for (const v of vertices)
	{
		point(screen(project(translate_z(rotate_xz(v, angle), dz))));
	}

	for (const f of faces)
	{
		for (let i = 0; i < f.length; i++)
		{
			const a = vertices[f[i]];
			const b = vertices[f[(i+1)%f.length]];

			line(
				screen(project(translate_z(rotate_xz(a, angle), dz))),
				screen(project(translate_z(rotate_xz(b, angle), dz)))
			);
		}
	}

	setTimeout(frame, 1000/FPS);
}

setTimeout(frame, 1000/FPS);
