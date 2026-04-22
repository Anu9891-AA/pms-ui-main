import namor from "namor";

const range = (len) => {
  const arr = [];
  for (let i = 0; i < len; i++) {
    arr.push(i);
  }
  return arr;
};

const newGoal = () => {
  const statusChance = Math.random();
  return {
    prgmName: namor.generate({ words: 1, numbers: 0 }),
    prgmLevel: namor.generate({ words: 1, numbers: 0 }),
    prgmScope: namor.generate({ words: 1, numbers: 0 }),
    prgmCreationDate: "09/10/2020",
    prgmStatusFlg: statusChance > 0.5 ? true : false,
  };
};

export default function makeData(...lens) {
  const makeDataLevel = (depth = 0) => {
    const len = lens[depth];
    return range(len).map((d) => {
      return {
        ...newGoal(),
        subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined,
      };
    });
  };

  return makeDataLevel();
}
