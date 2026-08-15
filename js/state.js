export const initialState = () => ({
  answers: {},
  currentIndex: 0,
  adaptiveBranch: null,
  questionQueue: [],
  selectedPathway: null,
  profile: null
});

export function setNested(obj, path, value) {
  const keys = path.split(".");
  let cursor = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    cursor[keys[i]] ??= {};
    cursor = cursor[keys[i]];
  }
  cursor[keys[keys.length - 1]] = value;
}

export function getNested(obj, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
}
