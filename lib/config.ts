import { empty_condition as emptyCondition } from "./condition";

import type { NamedNode, Quad } from "@rdfjs/types";
import type { Condition } from "./condition";

export interface ShapeConfig {
    quads: Quad[];
    shapeId: NamedNode;
}

export interface Config {
    loose: boolean;
    polling: boolean;
    url: string;
    urlIsView: boolean;
    noShape: boolean;
    stateFile?: string;
    pollInterval: number;
    condition: Condition;
    defaultTimezone: string;
    after?: Date;
    before?: Date;
    shape?: ShapeConfig;
    shapeFile?: string;
    onlyDefaultGraph?: boolean;
    materialize?: boolean;
    lastVersionOnly?: boolean;
    includeMetadata?: boolean;
    fetch?: typeof fetch;
    /**
     * Enhanced fetch configuration (mapped to enhancedFetch)
     */
    safe?: boolean; // retry on any fetch errors by looping forever
    concurrent?: number; // max parallel requests per domain
    retry?: {
        maxRetries?: number;
        codes?: number[];
        base?: number; // base backoff in ms
    };
    auth?: {
        type: "basic";
        auth: string;
        host: string;
    };
}

export interface WithTarget {
    target: object;
}

const defaultConfig: Config = {
    urlIsView: false,
    noShape: false,
    condition: emptyCondition(),
    loose: false,
    polling: false,
    url: "",
    pollInterval: 200,
    defaultTimezone: "AoE",
    materialize: false,
    lastVersionOnly: false,
    includeMetadata: false,
    // enhanced_fetch defaults
    safe: false,
    concurrent: 10,
    retry: {
        maxRetries: 5,
        base: 500,
        codes: [408, 425, 429, 500, 502, 503, 504]
    },
};

const defaultTarget: WithTarget = {
    target: {},
};

export async function getConfig(): Promise<Config & WithTarget> {
    return Object.assign({}, defaultConfig, defaultTarget);
}

export function intoConfig(config: Partial<Config>): Config {
    return Object.assign({}, defaultConfig, defaultTarget, config);
}
