
export type Scene = {
  id: string;
  title: string;
};

export type Chapter = {
  id: string;
  title: string;
  scenes: Scene[];
};
