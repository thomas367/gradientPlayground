import {
    applyOpacity,
    createColorStop,
    generateBackground,
    generateCSS,
    generateGradient,
    getNewColorStopPosition,
} from 'utils/gradient';
import type { GradientLayer } from 'types/gradient';
import { GradientType, Shape } from 'types/gradient';

const linear: GradientLayer = {
    id: 'linear-1',
    type: GradientType.LINEAR,
    enabled: true,
    angle: 90,
    stops: [
        { id: '1', color: '#ff0000', position: 0, opacity: 1 },
        { id: '2', color: '#0000ff', position: 100, opacity: 1 },
    ],
};

describe('Gradient CSS generator', () => {
    test('creates color stops using percentage positions', () => {
        expect(createColorStop().position).toBe(50);
    });

    test.each([
        { description: 'full opacity', color: '#ff0000', opacity: 1, expected: '#ff0000ff' },
        { description: 'zero opacity', color: '#ff0000', opacity: 0, expected: '#ff000000' },
        { description: 'partial opacity', color: '#ff0000', opacity: 0.5, expected: '#ff000080' },
        { description: 'opacity below zero', color: '#ff0000', opacity: -0.5, expected: '#ff000000' },
        { description: 'opacity above one', color: '#ff0000', opacity: 1.5, expected: '#ff0000ff' },
        { description: 'three-digit HEX', color: '#f00', opacity: 1, expected: '#ff0000ff' },
        { description: 'six-digit HEX', color: '#ff0000', opacity: 1, expected: '#ff0000ff' },
        { description: 'four-digit HEXA', color: '#f008', opacity: 1, expected: '#ff000088' },
        { description: 'eight-digit HEXA', color: '#ff000080', opacity: 0.5, expected: '#ff000040' },
    ])('applies $description', ({ color, opacity, expected }) => {
        expect(applyOpacity(color, opacity)).toBe(expected);
    });

    test.each([
        { description: 'NaN opacity', opacity: Number.NaN },
        { description: 'infinite opacity', opacity: Number.POSITIVE_INFINITY },
    ])('throws a RangeError for $description', ({ opacity }) => {
        expect(() => applyOpacity('#ff0000', opacity)).toThrow(RangeError);
    });

    test('throws an Error for invalid HEX input', () => {
        expect(() => applyOpacity('not-a-color', 1)).toThrow(Error);
    });

    test('includes stop opacity in generated CSS', () => {
        const partlyTransparent: GradientLayer = {
            ...linear,
            stops: [{ ...linear.stops[0], opacity: 0.5 }, linear.stops[1]],
        };

        expect(generateGradient(partlyTransparent)).toBe('linear-gradient(90deg, #ff000080 0%, #0000ffff 100%)');
    });

    test('generates a linear gradient', () => {
        expect(generateGradient(linear)).toBe('linear-gradient(90deg, #ff0000ff 0%, #0000ffff 100%)');
    });

    test('generates a radial gradient', () => {
        const radial: GradientLayer = {
            ...linear,
            type: GradientType.RADIAL,
            shape: Shape.CIRCLE,
            position: { x: 30, y: 70 },
        };

        expect(generateGradient(radial)).toBe('radial-gradient(circle at 30% 70%, #ff0000ff 0%, #0000ffff 100%)');
    });

    test('generates a conic gradient', () => {
        const conic: GradientLayer = {
            ...linear,
            type: GradientType.CONIC,
            angle: 45,
            position: { x: 50, y: 50 },
        };

        expect(generateGradient(conic)).toBe('conic-gradient(from 45deg at 50% 50%, #ff0000ff 0deg, #0000ffff 360deg)');
    });

    test('sorts color stops by position', () => {
        const unsorted: GradientLayer = {
            ...linear,
            stops: [
                { id: '3', color: '#00ff00', position: 75, opacity: 1 },
                { id: '1', color: '#ff0000', position: 0, opacity: 1 },
                { id: '2', color: '#0000ff', position: 50, opacity: 1 },
            ],
        };

        expect(generateGradient(unsorted)).toBe('linear-gradient(90deg, #ff0000ff 0%, #0000ffff 50%, #00ff00ff 75%)');
    });

    test('supports identical color stop positions', () => {
        const identical: GradientLayer = {
            ...linear,
            stops: [
                { id: '1', color: '#ff0000', position: 50, opacity: 1 },
                { id: '2', color: '#0000ff', position: 50, opacity: 1 },
            ],
        };

        expect(generateGradient(identical)).toBe('linear-gradient(90deg, #ff0000ff 50%, #0000ffff 50%)');
    });

    test('converts conic stop positions to degrees', () => {
        const conic: GradientLayer = {
            ...linear,
            type: GradientType.CONIC,
            angle: 0,
            position: { x: 50, y: 50 },
            stops: [
                { id: '1', color: '#ff0000', position: 25, opacity: 1 },
                { id: '2', color: '#0000ff', position: 50, opacity: 1 },
            ],
        };

        expect(generateGradient(conic)).toBe('conic-gradient(from 0deg at 50% 50%, #ff0000ff 90deg, #0000ffff 180deg)');
    });

    test('does not mutate the original layer or stops', () => {
        const original: GradientLayer = {
            ...linear,
            stops: [
                { id: '2', color: '#0000ff', position: 100, opacity: 1 },
                { id: '1', color: '#ff0000', position: 0, opacity: 1 },
            ],
        };
        const originalSnapshot = JSON.parse(JSON.stringify(original)) as GradientLayer;

        generateGradient(original);

        expect(original).toEqual(originalSnapshot);
        expect(original.stops.map(({ position }) => position)).toEqual([100, 0]);
    });

    test('excludes disabled layers', () => {
        expect(generateBackground([{ ...linear, enabled: false }])).toBe('');
    });

    test('omits layers without color stops from generated CSS', () => {
        expect(generateGradient({ ...linear, stops: [] })).toBe('');
        expect(generateCSS([{ ...linear, stops: [] }])).toBe('background: none;');
    });

    test('generates a solid-color gradient from a single stop', () => {
        expect(generateGradient({ ...linear, stops: [linear.stops[0]] })).toBe(
            'linear-gradient(90deg, #ff0000ff 0%, #ff0000ff 0%)',
        );
    });

    test('preserves gradient layer order', () => {
        expect(generateBackground([linear, { ...linear, id: 'second' }])).toBe(
            `${generateGradient(linear)}, ${generateGradient(linear)}`,
        );
    });

    test('returns valid CSS when no layers are enabled', () => {
        expect(generateCSS([])).toBe('background: none;');
    });

    test.each([
        { positions: [], expected: 0 },
        { positions: [0], expected: 100 },
        { positions: [100], expected: 0 },
        { positions: [50], expected: 0 },
        { positions: [0, 50], expected: 100 },
        { positions: [0, 100], expected: 50 },
        { positions: [0, 50, 100], expected: 25 },
        { positions: [0, 25, 50, 100], expected: 75 },
        { positions: [100, 0], expected: 50 },
        { positions: [0, 0, 100], expected: 50 },
    ])('gets a new stop position for $positions', ({ positions, expected }) => {
        const stops = positions.map((position, index) => ({
            id: `${index}`,
            color: '#ffffff',
            position,
            opacity: 1,
        }));
        const originalStops = stops.map((stop) => ({ ...stop }));

        expect(getNewColorStopPosition(stops)).toBe(expected);
        expect(stops).toEqual(originalStops);
    });
});
