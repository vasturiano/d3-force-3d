export interface SimulationNodeDatum {
  index?: number;
  x?: number;
  y?: number;
  z?: number;
  vx?: number;
  vy?: number;
  vz?: number;
  fx?: number | null;
  fy?: number | null;
  fz?: number | null;
  [key: string]: any;
}

export interface SimulationLinkDatum<Node extends SimulationNodeDatum> {
  source: Node | string | number;
  target: Node | string | number;
  index?: number;
  [key: string]: any;
}

export type Accessor<Node, Value> = (node: Node, index: number, nodes: Node[]) => Value;
export type Force<Node extends SimulationNodeDatum> = ((alpha: number) => void) & {
  initialize?: (nodes: Node[], random?: () => number, numDimensions?: number) => void;
};

export interface ForceSimulation<Node extends SimulationNodeDatum> {
  tick(iterations?: number): this;
  restart(): this;
  stop(): this;
  numDimensions(): number;
  numDimensions(value: number): this;
  nodes(): Node[];
  nodes(nodes: Node[]): this;
  alpha(): number;
  alpha(value: number): this;
  alphaMin(): number;
  alphaMin(value: number): this;
  alphaDecay(): number;
  alphaDecay(value: number): this;
  alphaTarget(): number;
  alphaTarget(value: number): this;
  velocityDecay(): number;
  velocityDecay(value: number): this;
  randomSource(): () => number;
  randomSource(source: () => number): this;
  force(name: string): Force<Node> | undefined;
  force(name: string, force: Force<Node> | null): this;
  find(x: number, y?: number, z?: number, radius?: number): Node | undefined;
  on(typenames: string): ((this: ForceSimulation<Node>, ...args: any[]) => void) | undefined;
  on(typenames: string, listener: ((this: ForceSimulation<Node>, ...args: any[]) => void) | null): this;
}

export interface ForceCenter<Node extends SimulationNodeDatum> extends Force<Node> {
  x(): number; x(value: number): this;
  y(): number; y(value: number): this;
  z(): number; z(value: number): this;
  strength(): number; strength(value: number): this;
}

export interface ForceCollide<Node extends SimulationNodeDatum> extends Force<Node> {
  iterations(): number; iterations(value: number): this;
  strength(): number; strength(value: number): this;
  radius(): Accessor<Node, number>; radius(value: number | Accessor<Node, number>): this;
}

export interface ForceLink<Node extends SimulationNodeDatum, Link extends SimulationLinkDatum<Node>> extends Force<Node> {
  links(): Link[]; links(links: Link[]): this;
  id(): Accessor<Node, string | number>; id(id: Accessor<Node, string | number>): this;
  iterations(): number; iterations(value: number): this;
  strength(): number | Accessor<Link, number>; strength(value: number | Accessor<Link, number>): this;
  distance(): number | Accessor<Link, number>; distance(value: number | Accessor<Link, number>): this;
}

export interface ForceManyBody<Node extends SimulationNodeDatum> extends Force<Node> {
  strength(): number | Accessor<Node, number>; strength(value: number | Accessor<Node, number>): this;
  distanceMin(): number; distanceMin(value: number): this;
  distanceMax(): number; distanceMax(value: number): this;
  theta(): number; theta(value: number): this;
}

export interface ForceRadial<Node extends SimulationNodeDatum> extends Force<Node> {
  radius(): number | Accessor<Node, number>; radius(value: number | Accessor<Node, number>): this;
  strength(): number | Accessor<Node, number>; strength(value: number | Accessor<Node, number>): this;
  x(): number; x(value: number): this;
  y(): number; y(value: number): this;
  z(): number; z(value: number): this;
}

export interface ForcePosition<Node extends SimulationNodeDatum> extends Force<Node> {
  strength(): number | Accessor<Node, number>; strength(value: number | Accessor<Node, number>): this;
  x(): number | Accessor<Node, number>; x(value: number | Accessor<Node, number>): this;
  y(): number | Accessor<Node, number>; y(value: number | Accessor<Node, number>): this;
  z(): number | Accessor<Node, number>; z(value: number | Accessor<Node, number>): this;
}

export function forceSimulation<Node extends SimulationNodeDatum = SimulationNodeDatum>(nodes?: Node[], numDimensions?: number): ForceSimulation<Node>;
export function forceCenter<Node extends SimulationNodeDatum = SimulationNodeDatum>(x?: number, y?: number, z?: number): ForceCenter<Node>;
export function forceCollide<Node extends SimulationNodeDatum = SimulationNodeDatum>(radius?: number | Accessor<Node, number>): ForceCollide<Node>;
export function forceLink<Node extends SimulationNodeDatum = SimulationNodeDatum, Link extends SimulationLinkDatum<Node> = SimulationLinkDatum<Node>>(links?: Link[]): ForceLink<Node, Link>;
export function forceManyBody<Node extends SimulationNodeDatum = SimulationNodeDatum>(): ForceManyBody<Node>;
export function forceRadial<Node extends SimulationNodeDatum = SimulationNodeDatum>(radius: number | Accessor<Node, number>, x?: number, y?: number, z?: number): ForceRadial<Node>;
export function forceX<Node extends SimulationNodeDatum = SimulationNodeDatum>(x?: number | Accessor<Node, number>): ForcePosition<Node>;
export function forceY<Node extends SimulationNodeDatum = SimulationNodeDatum>(y?: number | Accessor<Node, number>): ForcePosition<Node>;
export function forceZ<Node extends SimulationNodeDatum = SimulationNodeDatum>(z?: number | Accessor<Node, number>): ForcePosition<Node>;
