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
    deadline: "09/09/2020",
    shortDescription: namor.generate({ words: 1, numbers: 0 }),
    longDescription: namor.generate({ words: 1, numbers: 0 }),
    createdDate: "09/10/2020",
    updatedDate: "09/10/2020",
  };
};

export default function makeData(...lens) {
  const makeDataRemainder = (depth = 0) => {
    const len = lens[depth];
    return range(len).map((d) => {
      return {
        ...newGoal(),
        subRows: lens[depth + 1] ? makeDataRemainder(depth + 1) : undefined,
      };
    });
  };

  return makeDataRemainder();
}
