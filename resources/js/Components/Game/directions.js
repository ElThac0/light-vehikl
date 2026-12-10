/**
 * Which way each Direction moves a player across the grid, as [dx, dy].
 * Rows run top to bottom, so North is up the board.
 */
export const DIRECTION_VECTORS = {
  North: [0, -1],
  East: [1, 0],
  South: [0, 1],
  West: [-1, 0],
};

/**
 * Clockwise rotation from an arrow pointing North, in degrees.
 */
export const DIRECTION_DEGREES = { North: 0, East: 90, South: 180, West: 270 };

/**
 * Whether a player's head should show an arrow for the way they're facing.
 */
export const showsArrow = (player) => player?.status !== 'crashed' && player?.direction in DIRECTION_VECTORS;
