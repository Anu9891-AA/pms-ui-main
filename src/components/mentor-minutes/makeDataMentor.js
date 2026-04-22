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
    internEmail: namor.generate({ words: 1, numbers: 0 }) + "@gmail.com",
    date: "01/02/2020",
    description: namor.generate({ words: 1, numbers: 0 }),
    totalHours: namor.generate({ words: 0, numbers: 2 }),
    totalDuration: statusChance,
    createdby: namor.generate({ words: 1, numbers: 0 }),
    updatedby: namor.generate({ words: 1, numbers: 0 }),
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
