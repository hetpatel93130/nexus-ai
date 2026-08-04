export const LENGTH_UNITS = {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.344,
} as const;

export const WEIGHT_UNITS = {
    mg: 0.001,
    g: 1,
    kg: 1000,
    oz: 28.349523125,
    lb: 453.59237,
} as const;

export const VOLUME_UNITS = {
    ml: 0.001,
    l: 1,
    tsp: 0.00492892,
    tbsp: 0.0147868,
    cup: 0.236588,
    pt: 0.473176,
    qt: 0.946353,
    gal: 3.78541,
} as const;