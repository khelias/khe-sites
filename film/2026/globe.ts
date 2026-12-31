// The snow globe of khe.ee/2026: khe-kuul's engine, changed by globe.patch, with a house made of khe.ee's ten rooms.
import { openStage, type Stage } from './web/src/globe/scene.ts';
import { DEPTH, EAVES, MADE_OF_ROOMS, openRooms, RIDGE, ROOM, SPOTS } from './web/src/globe/rooms.ts';
import { house } from '@khelias/geo/house/fixture';
import { NO_FACTS } from '@khelias/geo/house/register';
import { NO_CHANGES } from '@khelias/geo/house/shape';
import games from './rooms/games.webp';
import server from './rooms/server.webp';
import trips from './rooms/trips.webp';
import adventure from './rooms/adventure.webp';
import home from './rooms/home.webp';
import agents from './rooms/agents.webp';
import stories from './rooms/stories.webp';
import prints from './rooms/prints.webp';
import model from './rooms/model.webp';
import globe from './rooms/globe.webp';

type Point = [number, number, number];
const quad = (a: Point, b: Point, c: Point, d: Point) => [...a, ...b, ...c, ...a, ...c, ...d];

/** The house's shape, its gable to the viewer. */
function shape() {
  const [x, z, e, r] = [ROOM * 2.5 + 0.12, DEPTH / 2, EAVES, RIDGE];
  const walls = [
    ...quad([-x, 0, z], [x, 0, z], [x, e, z], [-x, e, z]), ...[-x, e, z, x, e, z, 0, r, z],
    ...quad([x, 0, -z], [-x, 0, -z], [-x, e, -z], [x, e, -z]), ...[x, e, -z, -x, e, -z, 0, r, -z],
    ...quad([x, 0, z], [x, 0, -z], [x, e, -z], [x, e, z]), ...quad([-x, 0, -z], [-x, 0, z], [-x, e, z], [-x, e, -z]),
  ];
  const front = z + 0.75;
  const roofs = [...quad([x, e, front], [x, e, -z], [0, r, -z], [0, r, front]), ...quad([-x, e, -z], [-x, e, front], [0, r, front], [0, r, -z])];
  return house({ etak: MADE_OF_ROOMS, h: r, size: [2 * x, r, 2 * z], walls, roofs });
}

/** Where each room is in the house, in the order they light. */
export const spots = SPOTS.map(([x, y]) => ({ x, y, z: DEPTH / 2 + 0.5 }));
/** The rooms' pictures; the globe is opened once they are here. */
export const ready = openRooms([games, server, trips, adventure, home, agents, stories, prints, model, globe]);

export function open(host: HTMLElement, label: string): Stage | null {
  const stage = openStage(host);
  const main = shape();
  stage?.place({
    main, all: [main], label, color: '#9c2a24', lit: [], gift: false,
    facts: { ...NO_FACTS, finish: 'wood', cover: 'tin', year: 1938, floors: 2 },
    changes: { ...NO_CHANGES, style: { ...NO_CHANGES.style, wall: 0, paint: 1, frame: 0 } },
    yard: { men: 0, dog: false, cat: false, car: false, sledge: false },
  });
  return stage;
}
