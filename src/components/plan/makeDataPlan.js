import namor from "namor";

const range = (len) => {
  const arr = [];
  for (let i = 0; i < len; i++) {
    arr.push(i);
  }
  return arr;
};

const newPlan = () => {
  const statusChance = Math.random();
  return {
    name: namor.generate({ words: 1, numbers: 0 }),
    level: namor.generate({ words: 1, numbers: 0 }),
    short_des: namor.generate({ words: 1, numbers: 0 }),
    long_des: namor.generate({ words: 1, numbers: 0 }),
    deadlineDate: "01/02/2020",
    createdby: namor.generate({ words: 1, numbers: 0 }),
  };
};

export default function makeData(...lens) {
  const makeDataLevel = (depth = 0) => {
    const len = lens[depth];
    return range(len).map((d) => {
      return {
        ...newPlan(),
        subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined,
      };
    });
  };

  return makeDataLevel();
}
